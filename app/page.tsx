"use client";

import { useState, useEffect, useCallback } from "react";
import { phrases } from "@/data/phrases";
import Flashcard from "@/components/Flashcard";
import ProgressBar from "@/components/ProgressBar";

export default function Home() {
  const [index, setIndex] = useState(0);
  const [streak, setStreak] = useState(0);
  const [completedToday, setCompletedToday] = useState(0);

  // Загрузка стрика из localStorage
  useEffect(() => {
    const saved = localStorage.getItem("streak");
    const savedDate = localStorage.getItem("streakDate");
    const today = new Date().toDateString();

    if (savedDate === today && saved) {
      setStreak(parseInt(saved, 10));
    } else if (savedDate) {
      const lastDate = new Date(savedDate);
      const diff = (new Date().getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24);
      if (diff >= 1 && diff < 2) {
        // Сохраняем старый стрик, обновим дату при завершении
        setStreak(parseInt(saved || "0", 10));
      } else {
        setStreak(0);
      }
    }

    const completed = localStorage.getItem("completedToday");
    if (completed) setCompletedToday(parseInt(completed, 10));
  }, []);

  const handleNext = useCallback(() => {
    if (index < phrases.length - 1) {
      setIndex((prev) => prev + 1);
      const newCompleted = completedToday + 1;
      setCompletedToday(newCompleted);
      localStorage.setItem("completedToday", newCompleted.toString());
    } else {
      // Сброс + обновление стрика
      setIndex(0);
      const today = new Date().toDateString();
      const savedDate = localStorage.getItem("streakDate");

      if (savedDate !== today) {
        const newStreak = (parseInt(localStorage.getItem("streak") || "0", 10)) + 1;
        setStreak(newStreak);
        localStorage.setItem("streak", newStreak.toString());
        localStorage.setItem("streakDate", today);
      }

      localStorage.setItem("completedToday", "0");
      setCompletedToday(0);
    }
  }, [index, completedToday]);

  return (
    <main className="min-h-screen flex flex-col bg-bg">
      {/* Хедер */}
      <header className="px-6 pt-12 pb-2">
        <h1 className="text-2xl font-bold text-textPrimary tracking-tight">
          Spanish Trainer
        </h1>
        <p className="text-sm text-textSecondary mt-0.5">
          Заучивай фразы быстро
        </p>
      </header>

      <ProgressBar
        current={index + 1}
        total={phrases.length}
        streak={streak}
      />

      <Flashcard
        phrase={phrases[index]}
        onNext={handleNext}
        isLast={index === phrases.length - 1}
      />

      {/* Нижний отступ для безопасной зоны iOS */}
      <div className="h-8" />
    </main>
  );
}