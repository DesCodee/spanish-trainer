import { supabase } from '@/lib/supabase';

export function logEvent(userId: string | undefined, eventType: string, payload?: object) {
  if (!userId) return;
  // Fire-and-forget, не блокируем UI
  supabase.from('events').insert({ user_id: userId, event_type: eventType, payload: payload || {} }).then(() => {});
}