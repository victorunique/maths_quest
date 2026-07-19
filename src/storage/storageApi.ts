import type { Profile, AppSettings, ProfileHistoryStore, ShopStore, StatisticsStore } from '../types';
import { STORAGE_KEYS, DEFAULT_SETTINGS } from '../constants/defaults';
import { SHOP_ITEMS } from '../constants/shop';

export function loadProfiles(): Profile[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.profiles);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error loading profiles', e);
    return [];
  }
}

export function saveProfiles(profiles: Profile[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.profiles, JSON.stringify(profiles));
  } catch (e) {
    console.error('Error saving profiles', e);
  }
}

export function loadSettings(): AppSettings {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.settings);
    return data ? JSON.parse(data) : DEFAULT_SETTINGS;
  } catch (e) {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  } catch (e) {
    console.error('Error saving settings', e);
  }
}

export function loadHistory(profileId: string): ProfileHistoryStore {
  try {
    const data = localStorage.getItem(`${STORAGE_KEYS.historyPrefix}${profileId}`);
    return data ? JSON.parse(data) : { sessions: [], wrongQuestions: [] };
  } catch (e) {
    return { sessions: [], wrongQuestions: [] };
  }
}

export function saveHistory(profileId: string, history: ProfileHistoryStore): void {
  try {
    localStorage.setItem(`${STORAGE_KEYS.historyPrefix}${profileId}`, JSON.stringify(history));
  } catch (e) {
    console.error('Error saving history', e);
  }
}

export function loadShop(): ShopStore {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.shop);
    return data ? JSON.parse(data) : { items: SHOP_ITEMS };
  } catch (e) {
    return { items: SHOP_ITEMS };
  }
}

export function saveShop(shop: ShopStore): void {
  try {
    localStorage.setItem(STORAGE_KEYS.shop, JSON.stringify(shop));
  } catch (e) {
    console.error('Error saving shop', e);
  }
}

export function loadStatistics(): StatisticsStore {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.statistics);
    return data ? JSON.parse(data) : { profiles: {} };
  } catch (e) {
    return { profiles: {} };
  }
}

export function saveStatistics(stats: StatisticsStore): void {
  try {
    localStorage.setItem(STORAGE_KEYS.statistics, JSON.stringify(stats));
  } catch (e) {
    console.error('Error saving statistics', e);
  }
}
