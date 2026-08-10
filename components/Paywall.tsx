"use client";

import { X, Zap } from "lucide-react";

interface PaywallProps {
  reason: "limit" | "lives" | "premium";
  onClose: () => void;
  lang: "ru" | "en";
}

const copy = {
  ru: {
    limit: "Дневной лимит исчерпан",
    lives: "Жизни закончились",
    premium: "Требуется Premium",
    subtitle: "Продолжай учиться без ограничений",
    price: "$2.99/мес",
    cta: "Получить Premium",
  },
  en: {
    limit: "Daily limit reached",
    lives: "Out of lives",
    premium: "Premium required",
    subtitle: "Keep learning without limits",
    price: "$2.99/mo",
    cta: "Get Premium",
  },
};

export default function Paywall({ reason, onClose, lang }: PaywallProps) {
  const t = copy[lang];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-surface w-full max-w-sm rounded-3xl p-6 card-shadow text-center animate-card-in">
        <button onClick={onClose} className="absolute top-4 right-4 text-textMuted hover:text-textPrimary">
          <X size={20} />
        </button>
        <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Zap size={28} className="text-accentGlow" />
        </div>
        <h3 className="text-xl font-bold text-textPrimary mb-1">{t[reason]}</h3>
        <p className="text-textSecondary text-sm mb-6">{t.subtitle}</p>
        <div className="text-3xl font-bold text-accentGlow mb-6">{t.price}</div>
        <button className="w-full py-4 rounded-2xl bg-accent text-white font-semibold shadow-lg shadow-accent/25 active:scale-[0.98] transition-transform">
          {t.cta}
        </button>
        <p className="text-textMuted text-xs mt-4">Lifetime $29.99 also available</p>
      </div>
    </div>
  );
}