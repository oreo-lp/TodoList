import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAPIKey = import.meta.env.VITE_SUPABASE_API_KEY

if(!supabaseUrl) {
    throw new Error("supabaseUrl is null")
}
if(!supabaseAPIKey) {
    throw new Error("supabaseAPIKey is null")
}

export const supabase = createClient(supabaseUrl, supabaseAPIKey);