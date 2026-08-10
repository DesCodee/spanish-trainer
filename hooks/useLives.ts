import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';

export function useLives(userId: string | undefined) {
  const [lives, setLives] = useState(5);
  const [canPlay, setCanPlay] = useState(true);

  useEffect(() => {
    if (!userId) return;
    supabase.from('user_lives').select('*').eq('user_id', userId).single()
      .then(({ data }) => {
        if (data) {
          // Восстановление: 1 жизнь в час
          const hoursPassed = Math.floor((Date.now() - new Date(data.last_regen).getTime()) / 3600000);
          const newLives = Math.min(5, data.lives + hoursPassed);
          setLives(newLives);
          setCanPlay(newLives > 0);
          if (newLives !== data.lives) {
            supabase.from('user_lives').upsert({ user_id: userId, lives: newLives, last_regen: new Date().toISOString() });
          }
        }
      });
  }, [userId]);

  const loseLife = useCallback(async () => {
    if (!userId) return;
    const newLives = Math.max(0, lives - 1);
    setLives(newLives);
    setCanPlay(newLives > 0);
    await supabase.from('user_lives').upsert({ user_id: userId, lives: newLives, last_regen: new Date().toISOString() });
  }, [lives, userId]);

  return { lives, canPlay, loseLife };
}