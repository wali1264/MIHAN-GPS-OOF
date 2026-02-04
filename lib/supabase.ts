
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';

const supabaseUrl = 'https://fagzjjzanxnnwwplozfg.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZhZ3pqanphbnhubnd3cGxvemZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk5MzQ1MzIsImV4cCI6MjA4NTUxMDUzMn0.UB1DsTEf2HX7Y5t42T1MN61oHgoc5EJBvmO6C4XCguY';

export const supabase = createClient(supabaseUrl, supabaseKey);
