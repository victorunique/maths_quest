import React from 'react';
import { useSettings } from '../context/SettingsContext';

interface ComboTrackerProps {
  count: number;
}

export const ComboTracker: React.FC<ComboTrackerProps> = ({ count }) => {
  const { t } = useSettings();
  if (count < 5) return null;

  // Multipliers based on combo count
  let multiplier = '1.5x';
  let glowClass = 'shadow-emerald-200 border-emerald-300 bg-emerald-50 text-emerald-600';
  
  if (count >= 15) {
    multiplier = '2.5x';
    glowClass = 'shadow-rose-300 border-rose-300 bg-rose-50 text-rose-600 animate-pulse';
  } else if (count >= 10) {
    multiplier = '2.0x';
    glowClass = 'shadow-amber-200 border-amber-300 bg-amber-50 text-amber-600';
  }

  return (
    <div className={`flex items-center gap-2 px-4 py-2 border rounded-full font-black text-sm shadow-md animate-scaleUp select-none ${glowClass}`}>
      <span className="text-lg">⚡</span>
      <span>{count} {t('combo')}!</span>
      <span className="bg-white/95 px-2 py-0.5 rounded-full text-xs font-black shadow-sm">
        {multiplier} {t('stars')}
      </span>
    </div>
  );
};
