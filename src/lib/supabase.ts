// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

// Types untuk sensor data
export interface SensorReading {
  id?: number;
  distance: number;
  status: 'safe' | 'warning' | 'danger';
  timestamp: string;
  created_at?: string;
}

export interface SensorNotification {
  id?: number;
  message: string;
  type: 'info' | 'warning' | 'danger';
  distance: number;
  timestamp: string;
  created_at?: string;
}