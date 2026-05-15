import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://fxwduxtlyhtfpaajofmn.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ4d2R1eHRseWh0ZnBhYWpvZm1uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4NjEyNzcsImV4cCI6MjA5NDQzNzI3N30.OPLqRqy0cwJsww3ovbOkrxL0uym_Lxs2h2sY-7gZ_zs"
;
export const supabase = createClient(supabaseUrl, supabaseKey);