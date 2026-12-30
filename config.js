// Paste your Project URL below (Supabase > Project Settings > Data API).
const SUPABASE_URL = "https://ciewnfcyyaqvfotbelry.supabase.co";
// The publishable key is safe in a website. Never put the sb_secret_ key here.
const SUPABASE_KEY = "sb_publishable_cFGt0ZPVkXFdjUAXTxXsiQ_KnD1L1DS";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth:{ storage:window.sessionStorage } });
