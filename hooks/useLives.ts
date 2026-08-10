"use client";

import { useState, useEffect, useCallback } from 'react';

export function useLives(userId: string | undefined) {
  const [lives, setLives] = useState(5);
  const [canPlay, setCanPlay] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('lives');
    if (saved) setLives(parseInt(saved, 10));
  }, []);

  const loseLife = useCallback(() => {
    setLives((prev) => {
      const next = Math.max(0, prev - 1);
      localStorage.setItem('lives', next.toString());
      return next;
    });
  }, []);

  return { lives, canPlay: lives > 0, loseLife };
}