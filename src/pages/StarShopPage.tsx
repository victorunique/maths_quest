import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useSettings } from '../context/SettingsContext';
import { SHOP_ITEMS } from '../constants/shop';
import { ShopItemCard } from '../components/ShopItemCard';
import { Modal } from '../components/Modal';
import { Toast } from '../components/Toast';
import { purchaseItem } from '../shop/shopService';
import { applyTheme } from '../theme/themeManager';
import type { ShopItem } from '../types';

export const StarShopPage: React.FC = () => {
  const { activeProfile, updateActiveProfile } = useProfile();
  const { t, settings } = useSettings();
  const navigate = useNavigate();

  if (!activeProfile) return null;

  // States
  const [filterType, setFilterType] = useState<'avatar' | 'theme' | 'cosmetic'>('avatar');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'error'>('success');
  const [pendingItem, setPendingItem] = useState<ShopItem | null>(null);

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const filteredItems = SHOP_ITEMS.filter(item => item.type === filterType);

  const handlePurchaseClick = (itemId: string) => {
    const item = SHOP_ITEMS.find(i => i.id === itemId);
    if (item) {
      setPendingItem(item);
    }
  };

  const handleConfirmPurchase = () => {
    if (!pendingItem) return;

    const res = purchaseItem(activeProfile, pendingItem.id);
    if (res.success && res.profile) {
      // Update profile state in context
      updateActiveProfile(res.profile);
      showToast(`Unlocked: ${settings.language === 'ga' ? pendingItem.nameGA : pendingItem.nameEN}!`, 'success');
    } else {
      showToast(res.error || t('insufficientStars'), 'error');
    }

    setPendingItem(null);
  };

  const handleEquipItem = (itemId: string) => {
    const item = SHOP_ITEMS.find(i => i.id === itemId);
    if (!item) return;

    if (item.type === 'avatar') {
      updateActiveProfile({ avatar: itemId });
      showToast('Avatar equipped!', 'success');
    } else if (item.type === 'theme') {
      updateActiveProfile({ theme: itemId });
      applyTheme(itemId);
      showToast('Theme equipped!', 'success');
    } else if (item.type === 'cosmetic') {
      // General cosmetic effect (equipped/stored in themes list)
      updateActiveProfile({ theme: itemId });
      applyTheme(itemId);
      showToast('Effect activated!', 'success');
    }
  };

  const isUnlocked = (item: ShopItem): boolean => {
    return item.type === 'avatar'
      ? activeProfile.unlockedAvatars.includes(item.id)
      : activeProfile.unlockedThemes.includes(item.id);
  };

  const isActive = (item: ShopItem): boolean => {
    return item.type === 'avatar'
      ? activeProfile.avatar === item.id
      : activeProfile.theme === item.id;
  };

  return (
    <div className="flex flex-col gap-6 w-full py-4 select-none max-w-lg mx-auto animate-fadeIn">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/')} 
          className="w-10 h-10 bg-app-surface border border-gray-200/50 rounded-full flex items-center justify-center text-lg hover:bg-gray-100 transition active:scale-90 font-bold"
        >
          ←
        </button>
        <h2 className="text-2xl font-black text-app-text tracking-tight">
          {t('starShop')}
        </h2>
      </div>

      {/* Profile balance banner */}
      <div className="flex justify-between items-center bg-app-surface border border-gray-200/50 rounded-3xl p-5 shadow-sm">
        <span className="font-extrabold text-sm text-app-text-muted">Your Star Balance</span>
        <div className="flex items-center gap-1 font-black text-lg text-amber-500 bg-amber-50 px-4 py-1.5 rounded-full border border-amber-200">
          <span>⭐</span>
          <span>{Math.round(activeProfile.stars * 10) / 10}</span>
        </div>
      </div>

      {/* Filter Tabs (Avatars, Themes, Cosmetics) */}
      <div className="flex bg-gray-200 p-1 rounded-full border border-gray-200/20">
        {[
          { type: 'avatar' as const, label: t('avatars'), icon: '🐻' },
          { type: 'theme' as const, label: t('themes'), icon: '🎨' },
          { type: 'cosmetic' as const, label: t('cosmetics'), icon: '✨' }
        ].map(tab => (
          <button
            key={tab.type}
            onClick={() => setFilterType(tab.type)}
            className={`flex-1 py-2 text-center font-extrabold text-xs sm:text-sm rounded-full transition ${
              filterType === tab.type
                ? 'bg-brand-primary text-white shadow-sm'
                : 'text-app-text-muted hover:text-app-text'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Shop items grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {filteredItems.map(item => (
          <ShopItemCard
            key={item.id}
            item={item}
            userStars={activeProfile.stars}
            isUnlocked={isUnlocked(item)}
            isActive={isActive(item)}
            onPurchase={handlePurchaseClick}
            onEquip={handleEquipItem}
          />
        ))}
      </div>

      {/* Purchase Confirmation Modal */}
      {pendingItem && (
        <Modal
          isOpen={pendingItem !== null}
          title={t('buyItemTitle')}
          cancelText={t('cancel')}
          confirmText={t('confirm')}
          onClose={() => setPendingItem(null)}
          onConfirm={handleConfirmPurchase}
        >
          {t('buyItemConfirm')
            .replace('{name}', settings.language === 'ga' ? pendingItem.nameGA : pendingItem.nameEN)
            .replace('{cost}', pendingItem.cost.toString())}
        </Modal>
      )}

      {/* Toast Popups */}
      {toastMessage && <Toast message={toastMessage} type={toastType} />}
    </div>
  );
};
