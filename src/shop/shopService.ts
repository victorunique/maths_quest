import type { Profile } from '../types';
import { SHOP_ITEMS } from '../constants/shop';

/**
 * Handles cosmetic unlocks logic.
 * Deducts stars, adds items to profile unlocked arrays, and returns updated profile clone.
 */
export function purchaseItem(profile: Profile, itemId: string): { success: boolean; profile?: Profile; error?: string } {
  const item = SHOP_ITEMS.find(i => i.id === itemId);
  if (!item) {
    return { success: false, error: 'Item not found in shop database' };
  }

  // Check if already unlocked (cosmetic items fall back to unlockedThemes for simplicity)
  const isUnlocked = item.type === 'avatar'
    ? profile.unlockedAvatars.includes(itemId)
    : profile.unlockedThemes.includes(itemId);

  if (isUnlocked) {
    return { success: false, error: 'Item is already unlocked' };
  }

  // Check star balance
  if (profile.stars < item.cost) {
    return { success: false, error: 'Insufficient stars' };
  }

  // Deduct stars and add to unlocks
  const updatedProfile: Profile = {
    ...profile,
    stars: profile.stars - item.cost,
    unlockedAvatars: item.type === 'avatar'
      ? [...profile.unlockedAvatars, itemId]
      : profile.unlockedAvatars,
    unlockedThemes: item.type !== 'avatar'
      ? [...profile.unlockedThemes, itemId]
      : profile.unlockedThemes
  };

  return {
    success: true,
    profile: updatedProfile
  };
}
