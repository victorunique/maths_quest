import { describe, it, expect, beforeEach } from 'vitest';
import { backupData, restoreBackup, pruneHistory, validateStreak } from '../../src/storage/backup';
import { saveProfiles, saveSettings } from '../../src/storage/storageApi';
import { Profile, AppSettings, SessionHistoryEntry } from '../../src/types';

describe('Storage Backup & Restore Engine (TDD)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  const sampleProfile: Profile = {
    id: 'profile-1',
    nickname: 'Fiona',
    avatar: 'bear',
    theme: 'classic',
    streak: 2,
    bestStreak: 2,
    stars: 50,
    totalStarsEarned: 50,
    unlockedAvatars: ['bear'],
    unlockedThemes: ['classic'],
    achievements: [],
    lastPracticeDate: '2026-07-18',
    createdDate: '2026-07-17T12:00:00Z'
  };

  const sampleSettings: AppSettings = {
    language: 'en',
    accessibility: {
      largeText: false,
      highContrast: false,
      dyslexiaFont: false,
      reducedMotion: false,
      creamBackground: false
    }
  };

  it('ITC-BACKUP-VAL-01: exports and restores a valid backup', () => {
    // Save some initial data
    saveProfiles([sampleProfile]);
    saveSettings(sampleSettings);
    localStorage.setItem('maths_app_shop', JSON.stringify({ items: [] }));
    localStorage.setItem('maths_app_statistics', JSON.stringify({ profiles: {} }));
    localStorage.setItem('maths_app_history_profile-1', JSON.stringify({ sessions: [], wrongQuestions: [] }));

    // Export backup
    const exported = backupData();
    expect(exported).toContain('maths_app_profiles');
    expect(exported).toContain('maths_app_settings');

    // Clear local storage
    localStorage.clear();

    // Restore backup
    const result = restoreBackup(exported);
    expect(result.success).toBe(true);
    expect(result.error).toBeUndefined();

    // Verify data restored
    const profiles = JSON.parse(localStorage.getItem('maths_app_profiles')!);
    expect(profiles.length).toBe(1);
    expect(profiles[0].nickname).toBe('Fiona');
  });

  it('ITC-BACKUP-VAL-02: rejects corrupted or invalid JSON backups', () => {
    // 1. Invalid JSON string
    const result1 = restoreBackup('invalid-json{');
    expect(result1.success).toBe(false);
    expect(result1.error).toContain('JSON');

    // 2. Missing core key or incorrect schema (missing maths_app_profiles)
    const badBackup = JSON.stringify({
      maths_app_settings: sampleSettings
    });
    const result2 = restoreBackup(badBackup);
    expect(result2.success).toBe(false);
    expect(result2.error).toContain('profiles');
  });

  it('ITC-BACKUP-VAL-03: restores legacy backup with missing shop key and regenerates defaults', () => {
    const legacyBackup = JSON.stringify({
      maths_app_profiles: [sampleProfile],
      maths_app_settings: sampleSettings,
      maths_app_statistics: { profiles: {} }
    });

    const result = restoreBackup(legacyBackup);
    expect(result.success).toBe(true);
    expect(localStorage.getItem('maths_app_shop')).toBeDefined();
    const shop = JSON.parse(localStorage.getItem('maths_app_shop')!);
    expect(shop.items).toBeDefined();
    expect(shop.items.length).toBeGreaterThan(0); // Default items regenerated
  });

  it('prunes history to maximum 30 entries (sliding window)', () => {
    // Generate 35 sessions
    const sessions: SessionHistoryEntry[] = Array.from({ length: 35 }, (_, i) => ({
      sessionId: `session-${i}`,
      mode: 'focus',
      stage: 2,
      timestamp: new Date().toISOString(),
      durationSeconds: 120,
      score: 10,
      totalQuestions: 10,
      starsEarned: 10,
      questions: []
    }));

    const pruned = pruneHistory(sessions);
    expect(pruned.length).toBe(30);
    // Preserves the newest sessions (first items)
    expect(pruned[0].sessionId).toBe('session-0');
    expect(pruned[29].sessionId).toBe('session-29');
  });

  it('validates streak increments correctly (BR-1)', () => {
    // If last practice was yesterday, streak increments
    const result1 = validateStreak('2026-07-18', '2026-07-19', 5);
    expect(result1.streak).toBe(6);

    // If last practice was today, streak is maintained but not incremented
    const result2 = validateStreak('2026-07-19', '2026-07-19', 5);
    expect(result2.streak).toBe(5);

    // If last practice was older than yesterday, streak resets to 1
    const result3 = validateStreak('2026-07-15', '2026-07-19', 5);
    expect(result3.streak).toBe(1);

    // If no prior practice, streak is 1
    const result4 = validateStreak(null, '2026-07-19', 0);
    expect(result4.streak).toBe(1);
  });
});
