interface ProgressBarProps {
  current: number;
  total: number;
  streak: number;
}

export default function ProgressBar({ current, total, streak }: ProgressBarProps) {
  const progress = Math.min((current / total) * 100, 100);

  return (
    <div className="px-6 pt-6 pb-2">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider">
            Прогресс
          </span>
          <span className="text-xs text-textMuted">
            {current}/{total}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-sm">🔥</span>
          <span className="text-sm font-bold text-textPrimary">{streak}</span>
        </div>
      </div>
      <div className="h-1.5 bg-surfaceHighlight rounded-full overflow-hidden">
        <div
          className="h-full bg-accent rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}