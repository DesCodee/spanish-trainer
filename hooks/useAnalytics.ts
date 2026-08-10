export function logEvent(userId: string | undefined, eventType: string, payload?: object) {
  if (!userId) return;
  // заглушка до подключения Supabase таблицы events
  console.log('[Analytics]', eventType, payload);
}