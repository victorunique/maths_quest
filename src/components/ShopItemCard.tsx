import React from 'react';
import type { ShopItem } from '../types';
import { useSettings } from '../context/SettingsContext';

interface ShopItemCardProps {
  item: ShopItem;
  userStars: number;
  isUnlocked: boolean;
  isActive: boolean;
  onPurchase: (id: string) => void;
  onEquip: (id: string) => void;
}

export const ShopItemCard: React.FC<ShopItemCardProps> = ({
  item,
  userStars,
  isUnlocked,
  isActive,
  onPurchase,
  onEquip
}) => {
  const { t, settings } = useSettings();
  const name = settings.language === 'ga' ? item.nameGA : item.nameEN;

  // Pricing styling
  const canAfford = userStars >= item.cost;
  
  let actionButton = null;

  if (isActive) {
    actionButton = (
      <button
        disabled
        className="w-full py-1.5 px-3 bg-gray-150 border border-gray-200 text-gray-400 font-extrabold text-xs rounded-full pointer-events-none"
      >
        {t('active')}
      </button>
    );
  } else if (isUnlocked) {
    actionButton = (
      <button
        onClick={() => onEquip(item.id)}
        className="w-full py-1.5 px-3 bg-white border border-brand-primary text-brand-primary hover:bg-brand-primary/5 font-extrabold text-xs rounded-full transition active:scale-95 btn-tactile"
      >
        {t('equip')}
      </button>
    );
  } else {
    actionButton = (
      <button
        onClick={() => canAfford && onPurchase(item.id)}
        disabled={!canAfford}
        className={`w-full py-1.5 px-3 font-extrabold text-xs rounded-full transition active:scale-95 btn-tactile ${
          canAfford 
            ? 'bg-brand-primary text-white hover:opacity-90' 
            : 'bg-rose-50 border border-rose-200 text-rose-400 opacity-60 cursor-not-allowed'
        }`}
      >
        ⭐ {item.cost}
      </button>
    );
  }

  // Visual thumbnail presentation helper
  const renderThumbnail = () => {
    if (item.type === 'avatar') {
      return (
        <div className="w-12 h-12 bg-app-bg border border-gray-100 rounded-full flex items-center justify-center text-3xl shadow-inner">
          <span>{item.assetPath}</span>
        </div>
      );
    }

    if (item.type === 'theme') {
      // Tiny colored theme panel swatch
      let swatchClass = 'bg-gray-100';
      if (item.id === 'space') swatchClass = 'bg-[#0B0F19] border-[#161F30]';
      if (item.id === 'forest') swatchClass = 'bg-[#EDF2EE] border-emerald-300';
      if (item.id === 'ocean') swatchClass = 'bg-[#E8F1F5] border-sky-300';
      if (item.id === 'candy') swatchClass = 'bg-[#FFF3F8] border-pink-200';
      if (item.id === 'castle') swatchClass = 'bg-[#F4F2F7] border-purple-200';

      return (
        <div className={`w-12 h-12 rounded-xl border flex items-center justify-center text-lg ${swatchClass}`}>
          🎨
        </div>
      );
    }

    return (
      <div className="w-12 h-12 bg-amber-50 border border-amber-100 rounded-xl flex items-center justify-center text-lg">
        ✨
      </div>
    );
  };

  return (
    <div className="w-full bg-app-surface border border-gray-200/50 rounded-2xl p-4 shadow-sm flex flex-col justify-between items-center text-center select-none min-h-[160px]">
      <div className="flex flex-col items-center gap-2 mb-3">
        {renderThumbnail()}
        <h4 className="font-extrabold text-app-text text-xs sm:text-sm tracking-tight truncate max-w-[120px] sm:max-w-none">
          {name}
        </h4>
      </div>

      <div className="w-full">
        {actionButton}
      </div>
    </div>
  );
};
