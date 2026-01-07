/**
 * genesis_Macro - Supabase Client
 */

import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

// Custom storage adapter for React Native using SecureStore
const ExpoSecureStoreAdapter = {
  getItem: async (key: string) => {
    if (Platform.OS === 'web') {
      return localStorage.getItem(key);
    }
    return SecureStore.getItemAsync(key);
  },
  setItem: async (key: string, value: string) => {
    if (Platform.OS === 'web') {
      localStorage.setItem(key, value);
      return;
    }
    await SecureStore.setItemAsync(key, value);
  },
  removeItem: async (key: string) => {
    if (Platform.OS === 'web') {
      localStorage.removeItem(key);
      return;
    }
    await SecureStore.deleteItemAsync(key);
  },
};

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: ExpoSecureStoreAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Export types for database
export type Database = {
  public: {
    Tables: {
      athlete_profiles: {
        Row: {
          id: string;
          display_name: string | null;
          sport: string | null;
          training_frequency: number | null;
          goals: string[];
          dietary_restrictions: string[];
          knowledge_level: 'beginner' | 'intermediate' | 'advanced';
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database['public']['Tables']['athlete_profiles']['Row'],
          'created_at' | 'updated_at'
        >;
        Update: Partial<
          Database['public']['Tables']['athlete_profiles']['Insert']
        >;
      };
      habits: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string | null;
          icon: string;
          frequency: 'daily' | 'weekly' | 'custom';
          target_days: number[] | null;
          order_index: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['habits']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['habits']['Insert']>;
      };
      habit_logs: {
        Row: {
          id: string;
          habit_id: string;
          date: string;
          status: 'pending' | 'partial' | 'complete' | 'skipped';
          completed_at: string | null;
          notes: string | null;
        };
        Insert: Omit<Database['public']['Tables']['habit_logs']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['habit_logs']['Insert']>;
      };
      meal_logs: {
        Row: {
          id: string;
          user_id: string;
          date: string;
          meal_type: string;
          description: string | null;
          photo_url: string | null;
          calories: number | null;
          protein: number | null;
          carbs: number | null;
          fat: number | null;
          fiber: number | null;
          ai_analysis: string | null;
          created_at: string;
        };
        Insert: Omit<
          Database['public']['Tables']['meal_logs']['Row'],
          'id' | 'created_at'
        >;
        Update: Partial<Database['public']['Tables']['meal_logs']['Insert']>;
      };
      chat_messages: {
        Row: {
          id: string;
          user_id: string;
          role: 'user' | 'assistant';
          content: string;
          is_voice: boolean;
          audio_url: string | null;
          metadata: Record<string, unknown> | null;
          created_at: string;
        };
        Insert: Omit<
          Database['public']['Tables']['chat_messages']['Row'],
          'id' | 'created_at'
        >;
        Update: Partial<Database['public']['Tables']['chat_messages']['Insert']>;
      };
    };
  };
};
