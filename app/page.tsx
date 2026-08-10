"use client";

import { useState, useEffect, useCallback } from "react";
import { levels, ui, Lang, Level, Lesson } from "@/data/content";
import LevelSelect from "@/components/LevelSelect";
import LessonSelect from "@/components/LessonSelect";
import Flashcard from "@/components/Flashcard";
import ProgressBar from "@/components/ProgressBar";
import { Globe } from "lucide-react";

type Screen = "levels" | "lessons" | "training";

export default function Home() {
  const [lang, setLang] = useState<Lang>("ru");
  const [screen, setScreen] = useState<Screen>("levels");
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [index, setIndex] = useState(0);
  const [streak, setStreak] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  const t = ui[lang];

  useEffect(() => {
    const savedLang = localStorage.getItem("lang") as Lang;
    if (savedLang) setLang(savedLang);
    const savedStreak = localStorage.getItem("streak");
    const savedDate = localStorage.getItem("streakDate");
    const today = new Date().toDateString();
    if (savedDate === today && savedStreak) setStreak(parseInt(savedStreak, 10));
    const savedCompleted = localStorage.getItem("completedLessons");
    if (savedCompleted) setCompletedLessons(JSON.parse(savedCompleted));
  }, []);

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  const handleLevelSelect = (level: Level) => {
    setSelectedLevel(level);
    setScreen("lessons");
  };

  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setIndex(0);
    setScreen("training");
  };

  const handleBack = () => {
    if (screen === "training") {
      setScreen("lessons");
    } else if (screen === "lessons") {
      setScreen("levels");
      setSelectedLevel(null);
    }
  };

  const handleNext = useCallback(() => {
    if (!selectedLesson) return;
    if (index < selectedLesson.phrases.length - 1) {
      setIndex((prev) => prev + 1);
    } else {
      // Урок пройден
      const newCompleted = [...new Set([...completedLessons, selectedLesson.id])];
      setCompletedLessons(newCompleted);
      localStorage.setItem("completedLessons", JSON.stringify(newCompleted));

      const today = new Date().toDateString();
      const savedDate = localStorage.getItem("streakDate");
      if (savedDate !== today) {
        const newStreak = (parseInt(localStorage.getItem("streak") || "0", 10)) + 1;
        setStreak(newStreak);
        localStorage.setItem("streak", newStreak.toString());
        localStorage.setItem("streakDate", today);
      }

      setIndex(0);
      setScreen("lessons");
    }
  }, [index, selectedLesson, completedLessons]);

  const toggleLang = () => {
    setLang((prev) => (prev === "ru" ? "en" : "ru"));
  };

  return (
    <main className="min-h-screen flex flex-col bg-bg">
      <header className="px-6 pt-12 pb-2 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary tracking-tight">{t.appName}</h1>
          <p className="text-sm text-textSecondary mt-0.5">{t.subtitle}</p>
        </div>
        <button
          onClick={toggleLang}
          className="p-2.5 rounded-2xl bg-surface text-textSecondary hover:text-textPrimary active:scale-90 transition-all"
          aria-label="Switch language"
        >
          <Globe size={18} />
          <span className="text-xs font-bold ml-1">{lang.toUpperCase()}</span>
        </button>
      </header>

      {screen === "levels" && (
        <LevelSelect levels={levels} lang={lang} t={t} onSelect={handleLevelSelect} />
      )}

      {screen === "lessons" && selectedLevel && (
        <LessonSelect
          level={selectedLevel}
          lang={lang}
          t={t}
          onBack={handleBack}
          onSelect={handleLessonSelect}
          completedLessons={completedLessons}
        />
      )}

      {screen === "training" && selectedLesson && (
        <>
          <div className="px-6 pt-4 pb-2 flex items-center">
            <button
              onClick={handleBack}
              className="text-sm text-textMuted hover:text-textPrimary transition-colors"
            >
              ← {t.back}
            </button>
          </div>
          <ProgressBar
            current={index + 1}
            total={selectedLesson.phrases.length}
            streak={streak}
            lang={lang}
            t={t}
          />
          <Flashcard
            phrase={selectedLesson.phrases[index]}
            lang={lang}
            t={t}
            onNext={handleNext}
            isLast={index === selectedLesson.phrases.length - 1}
          />
        </>
      )}

      <div className="h-8" />
    </main>
  );
}
