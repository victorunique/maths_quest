import React from 'react';

interface ProgressBarProps {
  total: number;
  currentIndex: number;
  userAnswers: Record<number, string>;
  correctAnswersMap: Record<number, boolean | null>; // true: correct, false: wrong, null: unanswered
  onSelectIndex?: (index: number) => void;
  disabled?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  total,
  currentIndex,
  userAnswers,
  correctAnswersMap,
  onSelectIndex,
  disabled = false
}) => {
  return (
    <div className="flex justify-between items-center w-full gap-1.5 sm:gap-2 my-4 px-2 select-none">
      {Array.from({ length: total }).map((_, idx) => {
        const isCurrent = idx === currentIndex;
        const answer = userAnswers[idx];
        const isCorrect = correctAnswersMap[idx];
        
        let markerColor = 'bg-gray-200 border-gray-300';
        let textClass = 'text-gray-400';

        if (isCorrect === true) {
          markerColor = 'bg-emerald-500 border-emerald-600 text-white';
          textClass = 'text-white';
        } else if (isCorrect === false) {
          markerColor = 'bg-rose-400 border-rose-500 text-white';
          textClass = 'text-white';
        } else if (isCurrent) {
          markerColor = 'bg-brand-primary border-brand-primary text-white shadow-sm';
          textClass = 'text-white font-black';
        } else if (answer) {
          // Draft Answer filled but not submitted (Focus Mode draft status)
          markerColor = 'bg-sky-100 border-sky-300 text-sky-600';
          textClass = 'text-sky-600 font-bold';
        }

        const isClickable = onSelectIndex && !disabled;

        return (
          <button
            key={idx}
            type="button"
            disabled={!isClickable}
            onClick={() => isClickable && onSelectIndex(idx)}
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center text-xs font-bold transition select-none ${markerColor} ${
              isClickable ? 'hover:scale-105 active:scale-95 cursor-pointer' : 'cursor-default pointer-events-none'
            }`}
            aria-label={`Go to Question ${idx + 1}`}
          >
            {isCorrect === true ? '✓' : isCorrect === false ? '✗' : idx + 1}
          </button>
        );
      })}
    </div>
  );
};
