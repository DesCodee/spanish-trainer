"use client";

import { ChevronLeft, Play, Lock } from "lucide-react";
import { Level, Lesson, Lang } from "@/data/content";

interface LessonSelectProps {
  level: Level;
  lang: Lang;
  t: Record<string, string>;
  onBack: () => void;
  onSelect: (lesson: Lesson) => void;
  completedLessons?: string[];
}

export default function LessonSelect({ level, lang, t, onBack, onSelect, completedLessons = [] }: LessonSelectProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="px-6 pt-12 pb-2 flex items-center gap-3">
        <button onClick={onBack} className="p-2 -ml-2 rounded-xl active:bg-surfaceHighlight transition-colors">
          <ChevronLeft size={22} className="text-textPrimary" />
        </button>
        <div>
          <h2 className="text-lg font-bold text-textPrimary">{level.title[lang]}</h2>
          <p className="text-xs text-textMuted">{level.lessons.length} {t.lessons.toLowerCase()}</p>
        </div>
      </div>

      <div className="px-6 pt-4 flex-1 overflow-y-auto space-y-3 pb-6">
        {level.lessons.map((lesson, idx) => {
          const isCompleted = completedLessons.includes(lesson.id);
          const isLocked = idx > 0 && !completedLessons.includes(level.lessons[idx - 1].id);

          return (
            <button
              key={lesson.id}
              onClick={() => !isLocked && onSelect(lesson)}
              disabled={isLocked}
              className={`w-full text-left p-5 rounded-2xl card-shadow transition-all ${
                isLocked
                  ? "bg-surface/50 opacity-50 cursor-not-allowed"
                  : "bg-surface active:scale-[0.98]"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-accent uppercase tracking-wider">
                      {t.lesson} {idx + 1}
                    </span>
                    {isCompleted && <span className="text-success text-xs">✓</span>}
                  </div>
                  <h3 className="text-base font-semibold text-textPrimary">{lesson.title[lang]}</h3>
                  <p className="text-sm text-textMuted mt-1">{lesson.description[lang]}</p>
                  <p className="text-xs text-textMuted mt-2">
                    {lesson.phrases.length} {t.phrase.toLowerCase()}
                  </p>
                </div>
                {isLocked ? (
                  <Lock size={18} className="text-textMuted ml-3" />
                ) : (
                  <Play size={18} className="text-accent ml-3" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}