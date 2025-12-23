import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://rgsuhdkgypwefzrbubzs.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJnc3VoZGtneXB3ZWZ6cmJ1YnpzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU3ODUxOTksImV4cCI6MjA4MTM2MTE5OX0.v3nM3H8Jx-0iCTCPEwKGl_xEtcGnepZAVG8hJ1jGfu8"; // dari Supabase Dashboard > Settings > API

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
