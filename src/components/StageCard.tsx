import React from 'react';
import { useSettings } from '../context/SettingsContext';

interface StageCardProps {
  stage: number;
  title: string;
  levels: string;
  topics: string[];
  isSelected: boolean;
  onSelect: () => void;
}

export const StageCard: React.FC<StageCardProps> = ({
  stage,
  title,
  levels,
  topics,
  isSelected,
  onSelect
}) => {
  const { t } = useSettings();
  
  // Highlight border if selected (PRD AC 4/Idea §23)
  const borderClass = isSelected 
    ? 'border-brand-primary border-3 ring-2 ring-brand-primary/10 bg-brand-primary/5' 
    : 'border-gray-200/50 bg-app-surface';

  const badgeEmoji = stage === 1 ? '🌱' : stage === 2 ? '🪴' : stage === 3 ? '🌳' : stage === 4 ? '⛰️' : '🔧';

  return (
    <button
      onClick={onSelect}
      className={`w-full p-5 border rounded-3xl shadow-sm hover:shadow-md hover:scale-[1.02] cursor-pointer transition select-none flex flex-col justify-between text-left ${borderClass}`}
    >
      <div className="flex items-center justify-between mb-2 w-full">
        <h3 className="font-extrabold text-app-text text-base sm:text-lg flex items-center gap-2">
          <span>{badgeEmoji}</span>
          <span>{title}</span>
        </h3>
        
        {isSelected && (
          <span className="text-xs font-black uppercase text-brand-primary bg-white px-2 py-0.5 rounded-full shadow-sm border border-brand-primary/20">
            Active
          </span>
        )}
      </div>

      <div className="text-app-text-muted text-xs font-bold mb-3 text-left w-full">
        {levels}
      </div>

      {/* Bulleted Topics list */}
      <ul className="text-left text-[11px] sm:text-xs text-app-text-muted list-disc list-inside space-y-0.5 w-full">
        {topics.map((topic, index) => (
          <li key={index} className="truncate max-w-[240px] sm:max-w-none">{topic}</li>
        ))}
      </ul>
    </button>
  );
};
