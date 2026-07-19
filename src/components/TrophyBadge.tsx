import React from 'react';

interface TrophyBadgeProps {
  score: number; // score out of 10
}

export const TrophyBadge: React.FC<TrophyBadgeProps> = ({ score }) => {
  let trophy = '🥉';
  let tier = 'Bronze';
  let color = 'text-amber-700 bg-amber-50 border-amber-200';

  if (score === 10) {
    trophy = '👑';
    tier = 'Gold';
    color = 'text-amber-500 bg-amber-50 border-amber-200 shadow-amber-100 shadow-md';
  } else if (score >= 8) {
    trophy = '🥈';
    tier = 'Silver';
    color = 'text-slate-500 bg-slate-50 border-slate-200';
  }

  return (
    <div className={`flex flex-col items-center justify-center p-4 border rounded-3xl w-24 h-24 ${color}`}>
      <span className="text-4xl animate-pulse">{trophy}</span>
      <span className="text-xs font-black uppercase mt-1 tracking-wider">{tier}</span>
    </div>
  );
};
