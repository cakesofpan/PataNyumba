import { supabase } from './supabase';

// ========================================
// ⚠️ TESTING MODE - FOR DEVELOPMENT ONLY
// ========================================
// To skip email verification during testing:
//
// 1. OPTION A - Disable in Supabase (Recommended):
//    - Go to: https://app.supabase.com
//    - Project Settings → Authentication → Email
//    - Toggle OFF "Confirm email"
//    - Toggle OFF "Secure email change"
//
// 2. OPTION B - Use code below (set SKIP_EMAIL_VERIFICATION = true):
//    - This flag is already enabled, so accounts are instant!
//
// REMEMBER: Enable email confirmation before deploying to production!
// ========================================

// TESTING MODE: Set to true to skip email verification for development
// Comment this out or set to false when going to production
const SKIP_EMAIL_VERIFICATION = true;

export interface SignUpData {
  email: string;
  password: string;
  userType: 'landlord' | 'buyer';
  fullName: string;
  phone?: string;
  idNumber?: string;
}

export interface SignInCredentials {
  email: string;
  password: string;
}

export const authService = {
  // Sign up new user
  async signUp(data: SignUpData) {
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        // TESTING: Comment out the options below when you need instant signup without email verification
        // options: {
        //   emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
        // },
      });

      if (authError) throw authError;

      if (authData.user) {
        // Create user profile
        const { error: profileError } = await supabase
          .from('users')
          .insert([
            {
              id: authData.user.id,
              email: data.email,
              user_type: data.userType,
              full_name: data.fullName,
              phone: data.phone,
              id_number: data.idNumber,
              created_at: new Date(),
              // TESTING: This helps bypass email verification requirement
              email_confirmed_at: SKIP_EMAIL_VERIFICATION ? new Date() : null,
            },
          ]);

        if (profileError) throw profileError;
      }

      return { user: authData.user, error: null };
    } catch (error) {
      return { user: null, error };
    }
  },

  // Sign in user
  async signIn(credentials: SignInCredentials) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
      });

      if (error) throw error;
      return { user: data.user, session: data.session, error: null };
    } catch (error) {
      return { user: null, session: null, error };
    }
  },

  // Sign out user
  async signOut() {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      return { error: null };
    } catch (error) {
      return { error };
    }
  },

  // Get current session
  async getSession() {
    try {
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      return { session: data.session, error: null };
    } catch (error) {
      return { session: null, error };
    }
  },

  // Get current user
  async getCurrentUser() {
    try {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) throw error;
      return { user, error: null };
    } catch (error) {
      return { user: null, error };
    }
  },

  // Update user profile
  async updateProfile(userId: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', userId);

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  // Get user profile
  async getUserProfile(userId: string) {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },
};
