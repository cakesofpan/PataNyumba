import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { authService } from '@/lib/auth';
import { chatService } from '@/lib/chat';
import Chat from '@/components/Chat';

export default function Messages() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [conversations, setConversations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedConversation, setSelectedConversation] = useState<any>(null);

  useEffect(() => {
    const getUser = async () => {
      const { user } = await authService.getCurrentUser();
      if (!user) {
        router.push('/auth/signin?redirect=/messages');
        return;
      }

      setCurrentUser(user);
      fetchConversations(user.id);
    };

    getUser();
  }, []);

  const fetchConversations = async (userId: string) => {
    setIsLoading(true);
    const { data } = await chatService.getUserConversations(userId);
    if (data) {
      // Group messages by property_id to get unique conversations
      const grouped = Array.from(
        new Map(data.map((item) => [item.property_id, item])).values()
      );
      setConversations(grouped);
    }
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <div className="container-custom py-8">
        <div className="text-center">Loading messages...</div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="container-custom py-8">
        <div className="text-center">Please sign in to view messages</div>
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Messages</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Conversations List */}
        <div className="lg:col-span-1">
          {conversations.length === 0 ? (
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-gray-600">No conversations yet</p>
              <Link href="/" className="btn-primary mt-4 inline-block">
                Browse Properties
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {conversations.map((conversation) => (
                <button
                  key={conversation.property_id}
                  onClick={() => setSelectedConversation(conversation)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition ${
                    selectedConversation?.property_id ===
                    conversation.property_id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <h4 className="font-semibold text-gray-800">
                    {conversation.properties?.title || 'Property'}
                  </h4>
                  <p className="text-sm text-gray-600 truncate">
                    {conversation.message}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(conversation.created_at).toLocaleDateString()}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-2">
          {selectedConversation ? (
            <Chat
              propertyId={selectedConversation.property_id}
              recipientId={
                selectedConversation.sender_id === currentUser.id
                  ? selectedConversation.receiver_id
                  : selectedConversation.sender_id
              }
              currentUserId={currentUser.id}
              propertyTitle={selectedConversation.properties?.title || 'Property'}
            />
          ) : (
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <p className="text-gray-600">
                Select a conversation to start messaging
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
