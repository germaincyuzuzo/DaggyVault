import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL = "https://zpjnqvqmcynynxpdaqpe.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpwam5xdnFtY3lueW54cGRhcXBlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE4MzczNTgsImV4cCI6MjA4NzQxMzM1OH0.vz4XxVkVYNzWxMoe1JG_LSGkiyIglrrYI0y4sS_ThfY";

if (!supabaseUrl || !supabaseAnonKey) {
  // These errors will surface during development and build to remind to set env vars.
  throw new Error(
    "Missing Supabase env vars. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

