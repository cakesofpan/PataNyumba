import { supabase } from './supabase';

export interface ChatMessage {
  id?: string;
  property_id: string;
  sender_id: string;
  receiver_id: string;
  message: string;
  created_at?: string;
}

export interface ChatConversation {
  property_id: string;
  userId: string;
  otherUserId: string;
}

export const chatService = {
  // Send message
  async sendMessage(message: ChatMessage) {
    try {
      const { data, error } = await supabase
        .from('messages')
        .insert([
          {
            ...message,
            created_at: new Date().toISOString(),
          },
        ])
        .select();

      if (error) throw error;
      return { data: data?.[0], error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  // Get conversation messages
  async getConversation(
    propertyId: string,
    userId: string,
    otherUserId: string
  ) {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('property_id', propertyId)
        .or(
          `and(sender_id.eq.${userId},receiver_id.eq.${otherUserId}),and(sender_id.eq.${otherUserId},receiver_id.eq.${userId})`
        )
        .order('created_at', { ascending: true });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  // Get user's conversations
  async getUserConversations(userId: string) {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select(
          'property_id, sender_id, receiver_id, message, created_at, properties(title, price), users!messages_sender_id_fkey(full_name)'
        )
        .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  // Get unread message count
  async getUnreadCount(userId: string) {
    try {
      const { count, error } = await supabase
        .from('messages')
        .select('*', { count: 'est' })
        .eq('receiver_id', userId)
        .eq('is_read', false);

      if (error) throw error;
      return { count, error: null };
    } catch (error) {
      return { count: null, error };
    }
  },

  // Mark messages as read
  async markAsRead(propertyId: string, userId: string, otherUserId: string) {
    try {
      const { error } = await supabase
        .from('messages')
        .update({ is_read: true })
        .eq('property_id', propertyId)
        .eq('receiver_id', userId)
        .eq('sender_id', otherUserId);

      if (error) throw error;
      return { error: null };
    } catch (error) {
      return { error };
    }
  },
};
