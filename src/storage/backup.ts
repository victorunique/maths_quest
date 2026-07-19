import type { Profile, AppSettings, SessionHistoryEntry, ProfileHistoryStore } from '../types';
import { STORAGE_KEYS } from '../constants/defaults';
import { SHOP_ITEMS } from '../constants/shop';

/**
 * Aggregates all application local storage data into a unified, stringified JSON payload.
 */
export function backupData(): string {
  const backup: Record<string, any> = {};

  // Fetch global keys
  const profilesStr = localStorage.getItem(STORAGE_KEYS.profiles);
  const settingsStr = localStorage.getItem(STORAGE_KEYS.settings);
  const shopStr = localStorage.getItem(STORAGE_KEYS.shop);
  const statisticsStr = localStorage.getItem(STORAGE_KEYS.statistics);

  if (profilesStr) backup[STORAGE_KEYS.profiles] = JSON.parse(profilesStr);
  if (settingsStr) backup[STORAGE_KEYS.settings] = JSON.parse(settingsStr);
  if (shopStr) backup[STORAGE_KEYS.shop] = JSON.parse(shopStr);
  if (statisticsStr) backup[STORAGE_KEYS.statistics] = JSON.parse(statisticsStr);

  // Fetch profile histories
  if (profilesStr) {
    const profiles: Profile[] = JSON.parse(profilesStr);
    profiles.forEach(p => {
      const historyKey = `${STORAGE_KEYS.historyPrefix}${p.id}`;
      const historyStr = localStorage.getItem(historyKey);
      if (historyStr) {
        backup[historyKey] = JSON.parse(historyStr);
      }
    });
  }

  return JSON.stringify(backup, null, 2);
}

/**
 * Validates and imports a JSON backup string, replacing all current local data.
 * Custom lightweight validation replaces heavy Zod dependencies.
 */
export function restoreBackup(jsonString: string): { success: boolean; error?: string } {
  let data: any;
  try {
    data = JSON.parse(jsonString);
  } catch (e) {
    return { success: false, error: 'Validation failed: Invalid JSON syntax' };
  }

  if (!data || typeof data !== 'object') {
    return { success: false, error: 'Validation failed: Invalid payload root' };
  }

  // 1. Validate Profiles
  const profiles = data[STORAGE_KEYS.profiles];
  if (!profiles || !Array.isArray(profiles)) {
    return { success: false, error: 'Validation failed: Missing or invalid profiles array' };
  }

  for (const p of profiles) {
    if (!p.id || typeof p.id !== 'string' || !p.nickname || typeof p.nickname !== 'string') {
      return { success: false, error: 'Validation failed: Profile schema mismatch' };
    }
  }

  // 2. Validate Settings
  const settings = data[STORAGE_KEYS.settings];
  if (!settings || typeof settings !== 'object') {
    return { success: false, error: 'Validation failed: Missing or invalid settings object' };
  }
  if (!settings.language || !['en', 'ga'].includes(settings.language)) {
    return { success: false, error: 'Validation failed: Invalid language configuration' };
  }

  // 3. Handle statistics (ensure it has profiles map)
  const statistics = data[STORAGE_KEYS.statistics] || { profiles: {} };

  // 4. Handle shop defaults (ITC-BACKUP-VAL-03 regeneration)
  const shop = data[STORAGE_KEYS.shop] || { items: SHOP_ITEMS };

  // All core checks passed. Commit transaction.
  try {
    // Clear current local storage completely (BR-4)
    localStorage.clear();

    // Save global settings, profiles, statistics, shop
    localStorage.setItem(STORAGE_KEYS.profiles, JSON.stringify(profiles));
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    localStorage.setItem(STORAGE_KEYS.statistics, JSON.stringify(statistics));
    localStorage.setItem(STORAGE_KEYS.shop, JSON.stringify(shop));

    // Save histories
    profiles.forEach(p => {
      const historyKey = `${STORAGE_KEYS.historyPrefix}${p.id}`;
      const history = data[historyKey] || { sessions: [], wrongQuestions: [] };
      localStorage.setItem(historyKey, JSON.stringify(history));
    });

    return { success: true };
  } catch (e: any) {
    return { success: false, error: `Write failure: ${e.message}` };
  }
}

/**
 * Prunes the detailed session history entries array to a maximum sliding window of 30.
 */
export function pruneHistory(sessions: SessionHistoryEntry[]): SessionHistoryEntry[] {
  if (sessions.length > 30) {
    return sessions.slice(0, 30);
  }
  return sessions;
}

/**
 * Helper to calculate yesterday's date string.
 */
function getYesterdayDateString(currentDateStr: string): string {
  const d = new Date(currentDateStr);
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}

/**
 * Validates and updates daily streak count based on practice date.
 */
export function validateStreak(
  lastPracticeDate: string | null,
  currentDate: string,
  currentStreak: number
): { streak: number } {
  if (!lastPracticeDate) {
    return { streak: 1 };
  }

  const lastStr = lastPracticeDate.split('T')[0];
  const currentStr = currentDate.split('T')[0];

  if (lastStr === currentStr) {
    return { streak: currentStreak };
  }

  const yesterdayStr = getYesterdayDateString(currentStr);
  if (lastStr === yesterdayStr) {
    return { streak: currentStreak + 1 };
  }

  // Older than yesterday: reset
  return { streak: 1 };
}
