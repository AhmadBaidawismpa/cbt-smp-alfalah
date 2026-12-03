// config.js - Konfigurasi Terpusat Supabase SMP AL FALAH
window.SUPABASE_CONFIG = {
  url: "https://iprykozhjepcwkauniqz.supabase.co",
  anonKey: "sb_publishable_0FvtvFyOJicgskfWLmmBzQ_6ZtV18JF"
};

window.supabaseClient = window.supabase.createClient(
  window.SUPABASE_CONFIG.url,
  window.SUPABASE_CONFIG.anonKey
);
