// =========================================================================
// KONFIGURASI KONEKSI SUPABASE - CBT SMP AL FALAH KARANGHARJO SILO JEMBER
// =========================================================================
const SUPABASE_URL = 'https://iprykozhjepcwkauniqz.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_0FvtvFyOJicgskfWLmmBzQ_6ZtV18JF';

if (typeof window !== 'undefined' && window.supabase) {
  window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} else {
  console.error('Library @supabase/supabase-js belum dimuat sebelum config.js');
}
