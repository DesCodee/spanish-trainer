"use client";

import { useState } from "react";
import { ChevronRight, RotateCcw, Eye, EyeOff } from "lucide-react";
import { Card, Lang } from "@/data/content";
import AudioButton from "./AudioButton";

interface FlashcardProps {
  card: Card;
  lang: Lang;
  t: Record<string, string>;
  onNext: () => void;
  isLast: boolean;
}

export default function Flashcard({ card, lang, t, onNext, isLast }: FlashcardProps) {
  const [revealed, setRevealed] = useState(false);
  const translation = lang === 'ru' ? card.ru : card.en;

  const handleNext = () => {
    setRevealed(false);
    onNext();
  };

  return (
    <div className="px-6 flex-1 flex flex-col justify-center">
      <div
        key={card.id}
        className="animate-card-in card-shadow bg-surface rounded-3xl p-8 flex flex-col items-center text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-textMuted mb-6">
          {card.type === "verb" ? t.verb : t.phrase}
        </span>
        <h2 className="text-3xl font-bold text-textPrimary mb-4 leading-tight">
          {card.spanish}
        </h2>
        <div className="mb-6">
          <AudioButton text={card.spanish} />
        </div>
        <div
          className={`transition-all duration-300 ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
          }`}
        >
          <p className="text-xl text-accentGlow font-medium mb-2">{translation}</p>
          {card.hint && (
            <p className="text-sm text-textMuted mt-2 font-mono">{card.hint}</p>
          )}
        </div>
        {!revealed && (
          <div className="h-16 flex items-center justify-center">
            <span className="text-textMuted text-sm">{t.tapToReveal}</span>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {!revealed ? (
          <button
            onClick={() => setRevealed(true)}
            className="w-full py-4 rounded-2xl bg-accent text-white font-semibold text-base shadow-lg shadow-accent/25 active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
          >
            <Eye size={18} />
            {t.show}
          </button>
        ) : (
          <>
            <button
              onClick={handleNext}
              className="w-full py-4 rounded-2xl bg-accent text-white font-semibold text-base shadow-lg shadow-accent/25 active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
            >
              {isLast ? (
                <>
                  <RotateCcw size={18} />
                  {t.restart}
                </>
              ) : (
                <>
                  {t.next}
                  <ChevronRight size={18} />
                </>
              )}
            </button>
            <button
              onClick={() => setRevealed(false)}
              className="w-full py-3 rounded-2xl bg-surfaceHighlight text-textSecondary font-medium active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
            >
              <EyeOff size={16} />
              {t.hide}
            </button>
          </>
        )}
      </div>
    </div>
  );
}