import React from 'react';
import type { WrongQuestion } from '../types';
import { useSettings } from '../context/SettingsContext';

interface MistakeCardProps {
  mistake: WrongQuestion;
  onPractice: (mistake: WrongQuestion) => void;
}

export const MistakeCard: React.FC<MistakeCardProps> = ({ mistake, onPractice }) => {
  const { t } = useSettings();

  // Cleared badge text
  const badgeLabel = mistake.correctRetryCount === 1 ? t('clearedState1') : t('clearedState0');
  const badgeColor = mistake.correctRetryCount === 1 
    ? 'bg-amber-50 border-amber-200 text-amber-600' 
    : 'bg-rose-50 border-rose-200 text-rose-500';

  const opLabel = mistake.operator.substring(0, 3).toUpperCase();

  return (
    <div className="w-full bg-app-surface border border-gray-200/50 rounded-2xl p-4 shadow-sm flex items-center justify-between gap-4 select-none">
      <div className="flex flex-col gap-1 text-left">
        {/* Arithmetic operator tag */}
        <span className="text-[9px] font-black tracking-wider text-app-text-muted bg-gray-100 px-2 py-0.5 rounded uppercase w-max">
          {opLabel}
        </span>
        
        {/* Equation preview */}
        <span className="text-xl font-extrabold text-app-text">
          {mistake.questionText} = ?
        </span>
      </div>

      <div className="flex items-center gap-3">
        {/* Progress badge */}
        <span className={`text-[10px] font-extrabold uppercase border px-2 py-1 rounded-full ${badgeColor}`}>
          {badgeLabel}
        </span>

        {/* Practice CTA button */}
        <button
          onClick={() => onPractice(mistake)}
          className="py-1.5 px-4 bg-brand-primary text-white hover:opacity-90 font-extrabold text-xs rounded-full transition active:scale-95 btn-tactile"
        >
          {t('practice')}
        </button>
      </div>
    </div>
  );
};
