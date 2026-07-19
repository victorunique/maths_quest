import React, { createContext, useContext, useState, useEffect } from 'react';
import type { AppSettings, SettingsContextType } from '../types';
import { DEFAULT_SETTINGS } from '../constants/defaults';
import { loadSettings, saveSettings } from '../storage/storageApi';
import { TRANSLATIONS } from '../constants/i18n';
import { applyAccessibility } from '../theme/themeManager';

const SettingsContext = createContext<SettingsContextType | null>(null);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AppSettings>(() => {
    return loadSettings();
  });

  // Apply accessibility classes on settings changes
  useEffect(() => {
    applyAccessibility(settings.accessibility);
    saveSettings(settings);
  }, [settings]);

  const toggleLanguage = () => {
    setSettings(prev => ({
      ...prev,
      language: prev.language === 'en' ? 'ga' : 'en'
    }));
  };

  const setAccessibilityOption = (option: keyof AppSettings['accessibility'], value: boolean) => {
    setSettings(prev => ({
      ...prev,
      accessibility: {
        ...prev.accessibility,
        [option]: value
      }
    }));
  };

  const updateSettings = (updates: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  /**
   * Translates keys and replaces placeholders like {name} or {cost}.
   */
  const t = (key: string): string => {
    const lang = settings.language;
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    const translation = (dict as any)[key];
    return translation !== undefined ? translation : key;
  };

  return (
    <SettingsContext.Provider value={{ settings, t, updateSettings, toggleLanguage, setAccessibilityOption }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};
