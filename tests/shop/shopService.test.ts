import { describe, it, expect } from 'vitest';
import { purchaseItem } from '../../src/shop/shopService';
import { Profile } from '../../src/types';

describe('Shop Service - purchaseItem (TDD)', () => {
  const baseProfile: Profile = {
    id: 'profile-id',
    nickname: 'Sean',
    avatar: 'bear',
    theme: 'classic',
    streak: 0,
    bestStreak: 0,
    stars: 120, // 120 stars balance
    totalStarsEarned: 120,
    unlockedAvatars: ['bear'],
    unlockedThemes: ['classic'],
    achievements: [],
    lastPracticeDate: null,
    createdDate: ''
  };

  it('ITC-SHOP-PURCHASE-01: fails if profile has insufficient stars', () => {
    // Astronaut avatar cost is 100 stars. Candy theme cost is 250 stars.
    // Buying candy theme (250 stars) with 120 stars should fail.
    const result = purchaseItem(baseProfile, 'candy');
    expect(result.success).toBe(false);
    expect(result.error).toContain('Insufficient stars');
    expect(result.profile).toBeUndefined();
  });

  it('ITC-SHOP-PURCHASE-02: succeeds if stars are sufficient, deducts stars and adds item to unlocked list', () => {
    // Buying astronaut avatar (100 stars) with 120 stars should succeed.
    const result = purchaseItem(baseProfile, 'astronaut');
    expect(result.success).toBe(true);
    expect(result.error).toBeUndefined();
    expect(result.profile).toBeDefined();
    
    const updated = result.profile!;
    expect(updated.stars).toBe(20); // 120 - 100
    expect(updated.unlockedAvatars).toContain('astronaut');
    expect(updated.unlockedAvatars).toContain('bear'); // preserves old
  });

  it('fails if item is already unlocked', () => {
    const unlockedProfile = {
      ...baseProfile,
      unlockedAvatars: ['bear', 'astronaut']
    };
    const result = purchaseItem(unlockedProfile, 'astronaut');
    expect(result.success).toBe(false);
    expect(result.error).toContain('already unlocked');
  });
});
