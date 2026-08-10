"use client";

import { ChevronRight } from "lucide-react";
import { Level, Lang } from "@/data/content";

interface LevelSelectProps {
  levels: Level[];
  lang: Lang;
  t: Record<string, string>;
  onSelect: (level: Level) => void;
}

export default function LevelSelect({ levels, lang, t, onSelect }: LevelSelectProps) {
  return (
    <div className="px-6 pt-6 flex-1 overflow-y-auto">
      <h2 className="text-lg font-bold text-textPrimary mb-4">{t.levels}</h2>
      <div className="space-y-3">
        {levels.map((level) => (
          <button
            key={level.id}
            onClick={() => onSelect(level)}
            className="w-full text-left p-5 rounded-2xl bg-surface card-shadow active:scale-[0.98] transition-transform"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-textPrimary">{level.title[lang]}</h3>
                <p className="text-sm text-textMuted mt-1">
                  {level.lessons.length} {t.lessons.toLowerCase()}
                </p>
              </div>
              <ChevronRight size={20} className="text-textMuted" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}