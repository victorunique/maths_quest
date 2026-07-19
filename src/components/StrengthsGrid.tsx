import React from 'react';
import type { OperatorMetrics } from '../types';
import { useSettings } from '../context/SettingsContext';

interface StrengthsGridProps {
  operatorBreakdown: {
    addition: OperatorMetrics;
    subtraction: OperatorMetrics;
    multiplication: OperatorMetrics;
    division: OperatorMetrics;
    indices: OperatorMetrics;
    bomdas: OperatorMetrics;
  };
}

export const StrengthsGrid: React.FC<StrengthsGridProps> = ({ operatorBreakdown }) => {
  const { t } = useSettings();

  const getAccuracy = (metrics: OperatorMetrics): number => {
    if (metrics.totalQuestions === 0) return 0;
    return Math.round((metrics.totalCorrect / metrics.totalQuestions) * 100);
  };

  const getBarColor = (accuracy: number): string => {
    if (accuracy >= 80) return 'bg-emerald-500';
    if (accuracy >= 50) return 'bg-amber-400';
    return 'bg-rose-400';
  };

  const operatorsList = [
    { key: 'addition', label: t('addition'), emoji: '➕', metrics: operatorBreakdown.addition },
    { key: 'subtraction', label: t('subtraction'), emoji: '➖', metrics: operatorBreakdown.subtraction },
    { key: 'multiplication', label: t('multiplication'), emoji: '✖️', metrics: operatorBreakdown.multiplication },
    { key: 'division', label: t('division'), emoji: '➗', metrics: operatorBreakdown.division },
    { key: 'indices', label: t('indices'), emoji: '🧮', metrics: operatorBreakdown.indices },
    { key: 'bomdas', label: t('bomdas'), emoji: '🧠', metrics: operatorBreakdown.bomdas }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full select-none">
      {operatorsList.map(op => {
        const accuracy = getAccuracy(op.metrics);
        const barColor = getBarColor(accuracy);
        
        return (
          <div 
            key={op.key}
            className="p-4 bg-app-surface border border-gray-200/50 rounded-2xl shadow-sm flex flex-col justify-between"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-extrabold text-sm text-app-text flex items-center gap-1.5">
                <span>{op.emoji}</span>
                <span>{op.label}</span>
              </span>
              <span className="text-xs font-black text-app-text-muted">
                {op.metrics.totalCorrect}/{op.metrics.totalQuestions} ({accuracy}%)
              </span>
            </div>

            {/* Progress track */}
            <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden shadow-inner border border-gray-200/30">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                style={{ width: `${accuracy}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
