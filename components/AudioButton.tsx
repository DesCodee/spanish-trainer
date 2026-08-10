"use client";

import { Volume2 } from "lucide-react";
import { useState, useCallback } from "react";

interface AudioButtonProps {
  text: string;
  lang?: string;
}

export default function AudioButton({ text, lang = "es-ES" }: AudioButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const speak = useCallback(() => {
    if (!window.speechSynthesis) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
  }, [text, lang]);

  return (
    <button
      onClick={speak}
      className={`p-3 rounded-2xl transition-all duration-200 active:scale-90 ${
        isPlaying
          ? "bg-accent/20 text-accentGlow"
          : "bg-surfaceHighlight text-textSecondary hover:text-textPrimary hover:bg-surfaceHighlight/80"
      }`}
      aria-label="Озвучить"
    >
      <Volume2 size={22} className={isPlaying ? "animate-pulse-soft" : ""} />
    </button>
  );
}