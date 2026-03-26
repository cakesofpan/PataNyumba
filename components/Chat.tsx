import React, { useState, useEffect, useRef } from 'react';
import { chatService } from '@/lib/chat';
import { supabase } from '@/lib/supabase';

interface ChatProps {
  propertyId: string;
  recipientId: string;
  currentUserId: string;
  propertyTitle: string;
}

export default function Chat({
  propertyId,
  recipientId,
  currentUserId,
  propertyTitle,
}: ChatProps) {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchMessages();

    // Subscribe to new messages
    const subscription = supabase
      .from('messages')
      .on('*', (payload) => {
        if (
          (payload.new as any).property_id === propertyId &&
          ((payload.new as any).sender_id === currentUserId ||
            (payload.new as any).receiver_id === currentUserId) &&
          ((payload.new as any).sender_id === recipientId ||
            (payload.new as any).receiver_id === recipientId)
        ) {
          setMessages((prev) => [...prev, payload.new]);
        }
      })
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [propertyId, currentUserId, recipientId]);

  const fetchMessages = async () => {
    setIsLoading(true);
    const { data } = await chatService.getConversation(
      propertyId,
      currentUserId,
      recipientId
    );
    if (data) {
      setMessages(data);
    }
    setIsLoading(false);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setIsSending(true);
    const { error } = await chatService.sendMessage({
      property_id: propertyId,
      sender_id: currentUserId,
      receiver_id: recipientId,
      message: newMessage,
    });

    if (!error) {
      setNewMessage('');
      fetchMessages();
    }
    setIsSending(false);
  };

  if (isLoading) {
    return <div className="text-center py-8">Loading messages...</div>;
  }

  return (
    <div className="flex flex-col h-96 bg-white rounded-lg shadow-md">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 rounded-t-lg">
        <h3 className="font-bold">{propertyTitle}</h3>
        <p className="text-sm opacity-90">Chat with landlord</p>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No messages yet. Start the conversation!
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.sender_id === currentUserId ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-lg ${
                  msg.sender_id === currentUserId
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-800'
                }`}
              >
                <p className="text-sm">{msg.message}</p>
                <p className="text-xs opacity-70 mt-1">
                  {new Date(msg.created_at).toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSendMessage} className="border-t p-4 bg-gray-50 rounded-b-lg">
        <div className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 input-field"
            disabled={isSending}
          />
          <button
            type="submit"
            disabled={isSending || !newMessage.trim()}
            className="btn-primary disabled:opacity-50"
          >
            {isSending ? 'Sending...' : 'Send'}
          </button>
        </div>
      </form>
    </div>
  );
}
