import { describe, it, expect, beforeEach } from 'vitest';
import { loadProfiles, saveProfiles, loadSettings, saveSettings } from '../../src/storage/storageApi';
import { Profile, AppSettings } from '../../src/types';

describe('Storage API - load/save profiles & settings (TDD)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('ITC-STORAGE-PROF-01: saves and loads profiles correctly', () => {
    // 1. Initial load should return empty array
    const initial = loadProfiles();
    expect(initial).toEqual([]);

    // 2. Save a new profile
    const testProfile: Profile = {
      id: 'uuid-v4-sean',
      nickname: 'Sean',
      avatar: 'bear',
      theme: 'classic',
      streak: 3,
      bestStreak: 5,
      stars: 120,
      totalStarsEarned: 150,
      unlockedAvatars: ['bear'],
      unlockedThemes: ['classic'],
      achievements: [
        { achievementId: 'first_steps', unlockedDate: '2026-07-19T12:00:00Z' }
      ],
      lastPracticeDate: '2026-07-18',
      createdDate: '2026-07-19T12:00:00Z'
    };

    saveProfiles([testProfile]);

    // 3. Inspect LocalStorage raw value
    const raw = localStorage.getItem('maths_app_profiles');
    expect(raw).toBeDefined();
    expect(typeof raw).toBe('string');
    expect(JSON.parse(raw!)).toEqual([testProfile]);

    // 4. Load profiles and check value
    const loaded = loadProfiles();
    expect(loaded.length).toBe(1);
    expect(loaded[0].nickname).toBe('Sean');
    expect(loaded[0].stars).toBe(120);
    expect(loaded[0].achievements.length).toBe(1);
  });

  it('saves and loads settings correctly', () => {
    const defaultSettings = loadSettings();
    expect(defaultSettings.language).toBe('en');
    expect(defaultSettings.accessibility.largeText).toBe(false);

    const newSettings: AppSettings = {
      language: 'ga',
      accessibility: {
        largeText: true,
        highContrast: true,
        dyslexiaFont: false,
        reducedMotion: true,
        creamBackground: true
      }
    };

    saveSettings(newSettings);
    expect(loadSettings().language).toBe('ga');
    expect(loadSettings().accessibility.largeText).toBe(true);
    expect(loadSettings().accessibility.creamBackground).toBe(true);
  });
});
