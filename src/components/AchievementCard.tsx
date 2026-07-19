import React from 'react';
import { useSettings } from '../context/SettingsContext';

interface AchievementCardProps {
  id: string;
  title: string;
  description: string;
  unlockedDate: string | null;
  reward: number;
  icon: string;
  onClickUnlock?: () => void;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({
  title,
  description,
  unlockedDate,
  reward,
  icon,
  onClickUnlock
}) => {
  const { t } = useSettings();
  const isUnlocked = unlockedDate !== null;

  // Formatting dates
  const formatDate = (isoStr: string) => {
    return isoStr.split('T')[0];
  };

  const handleCardClick = () => {
    if (isUnlocked && onClickUnlock) {
      onClickUnlock();
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className={`relative w-full border rounded-3xl p-5 flex items-start gap-4 transition select-none ${
        isUnlocked 
          ? 'bg-app-surface border-gray-200/50 hover:shadow-md cursor-pointer hover:scale-[1.01]' 
          : 'bg-gray-100/50 border-gray-200/30 opacity-60'
      }`}
    >
      {/* Icon circular container */}
      <div 
        className={`w-12 h-12 rounded-full border flex items-center justify-center text-2xl shadow-inner ${
          isUnlocked 
            ? 'bg-amber-50 border-amber-100' 
            : 'bg-gray-200 border-gray-300 grayscale'
        }`}
      >
        <span>{icon}</span>
      </div>

      <div className="flex-1 flex flex-col gap-1 text-left">
        <div className="flex justify-between items-center gap-2">
          <h4 className={`font-extrabold text-sm sm:text-base ${isUnlocked ? 'text-app-text' : 'text-gray-500'}`}>
            {title}
          </h4>
          
          {/* Star Reward badge */}
          <span 
            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
              isUnlocked 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                : 'bg-gray-150 border-gray-200 text-gray-500'
            }`}
          >
            {isUnlocked ? `${t('correct')} +${reward} ⭐` : `⭐ ${reward}`}
          </span>
        </div>

        <p className="text-app-text-muted text-[11px] sm:text-xs leading-relaxed">
          {description}
        </p>

        {isUnlocked && (
          <span className="text-[10px] text-brand-primary font-bold mt-1">
            ✓ Unlocked: {formatDate(unlockedDate)}
          </span>
        )}
      </div>
    </div>
  );
};
