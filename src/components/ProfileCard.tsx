import React from 'react';
import type { Profile } from '../types';

interface ProfileCardProps {
  profile: Profile;
  onSelect: (id: string) => void;
  onEdit?: (id: string, e: React.MouseEvent) => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ profile, onSelect, onEdit }) => {
  const getAvatarEmoji = (av: string) => {
    switch (av) {
      case 'bear': return '🐻';
      case 'owl': return '🦉';
      case 'fox': return '🦊';
      case 'astronaut': return '🚀';
      case 'robot': return '🤖';
      case 'dinosaur': return '🦖';
      case 'unicorn': return '🦄';
      default: return '🐻';
    }
  };

  return (
    <div 
      onClick={() => onSelect(profile.id)}
      className="relative w-full max-w-[220px] bg-app-surface border border-gray-200/50 rounded-3xl p-6 shadow-sm hover:shadow-md hover:scale-105 hover:border-brand-primary/50 cursor-pointer transition duration-200 select-none flex flex-col items-center justify-between"
    >
      {/* Edit button */}
      {onEdit && (
        <button
          type="button"
          onClick={(e) => onEdit(profile.id, e)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-sm hover:bg-gray-200 transition active:scale-90"
          aria-label={`Edit ${profile.nickname} profile`}
        >
          ⚙️
        </button>
      )}

      {/* Avatar Emoji circular base */}
      <div className="w-20 h-20 bg-app-bg border border-gray-100 rounded-full flex items-center justify-center text-5xl mb-4 shadow-inner">
        <span>{getAvatarEmoji(profile.avatar)}</span>
      </div>

      {/* Profile details */}
      <h3 className="font-extrabold text-app-text text-lg mb-3 tracking-tight text-center max-w-[160px] truncate">
        {profile.nickname}
      </h3>

      {/* Stats summary row */}
      <div className="flex gap-4 text-xs font-bold w-full justify-center">
        <div className="flex items-center gap-1 text-orange-500 bg-orange-50/50 px-2 py-0.5 rounded-full">
          <span>🔥</span>
          <span>{profile.streak}</span>
        </div>
        <div className="flex items-center gap-1 text-amber-500 bg-amber-50/50 px-2 py-0.5 rounded-full">
          <span>⭐</span>
          <span>{Math.round(profile.stars * 10) / 10}</span>
        </div>
      </div>
    </div>
  );
};
