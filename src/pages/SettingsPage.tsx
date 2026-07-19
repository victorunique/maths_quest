import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import { useProfile } from '../context/ProfileContext';
import { backupData, restoreBackup } from '../storage/backup';
import { Toast } from '../components/Toast';

export const SettingsPage: React.FC = () => {
  const { settings, t, setAccessibilityOption, toggleLanguage } = useSettings();
  const { selectProfile } = useProfile();
  const navigate = useNavigate();
  
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleBackup = () => {
    try {
      const data = backupData();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `maths_quest_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Data exported successfully!', 'success');
    } catch (e) {
      showToast('Export failed', 'error');
    }
  };

  const handleRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === 'string') {
        const res = restoreBackup(result);
        if (res.success) {
          showToast(t('restoreSuccess'), 'success');
          // Reload profiles lists
          setTimeout(() => {
            selectProfile(null);
            window.location.reload();
          }, 1500);
        } else {
          showToast(res.error || t('restoreFailed'), 'error');
        }
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-lg mx-auto py-4 select-none">
      {/* Header title */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/')} 
          className="w-10 h-10 bg-app-surface border border-gray-200/50 rounded-full flex items-center justify-center text-lg hover:bg-gray-100 transition active:scale-90 font-bold"
        >
          ←
        </button>
        <h2 className="text-2xl font-black text-app-text tracking-tight">
          {t('settings')}
        </h2>
      </div>

      {/* Language Section */}
      <section className="bg-app-surface border border-gray-200/50 rounded-3xl p-6 shadow-sm flex flex-col gap-4">
        <h3 className="font-extrabold text-app-text text-base border-b border-gray-200/50 pb-2">
          {t('language')}
        </h3>
        <div className="flex justify-between items-center">
          <span className="font-bold text-sm text-app-text">Gaeilge / English</span>
          <button
            onClick={toggleLanguage}
            className="px-6 py-1.5 bg-brand-primary text-white font-extrabold text-sm rounded-full shadow-sm hover:opacity-90 transition active:scale-95 btn-tactile"
          >
            {settings.language === 'en' ? 'English' : 'Gaeilge'}
          </button>
        </div>
      </section>

      {/* Accessibility Section */}
      <section className="bg-app-surface border border-gray-200/50 rounded-3xl p-6 shadow-sm flex flex-col gap-4">
        <h3 className="font-extrabold text-app-text text-base border-b border-gray-200/50 pb-2">
          {t('accessibility')}
        </h3>

        {/* Dynamic toggles grid */}
        <div className="flex flex-col gap-3">
          {[
            { key: 'largeText' as const, label: t('largeText'), icon: '🔎' },
            { key: 'highContrast' as const, label: t('highContrast'), icon: '🌗' },
            { key: 'dyslexiaFont' as const, label: t('dyslexiaFont'), icon: '📖' },
            { key: 'creamBackground' as const, label: t('creamBackground'), icon: '🍦' },
            { key: 'reducedMotion' as const, label: t('reducedMotion'), icon: '📴' }
          ].map(opt => (
            <div key={opt.key} className="flex justify-between items-center py-1">
              <span className="font-bold text-sm text-app-text flex items-center gap-2">
                <span>{opt.icon}</span>
                <span>{opt.label}</span>
              </span>

              {/* IOS Switch style checkbox */}
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.accessibility[opt.key]}
                  onChange={(e) => setAccessibilityOption(opt.key, e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-primary" />
              </label>
            </div>
          ))}
        </div>
      </section>

      {/* Backup & Restore Section */}
      <section className="bg-app-surface border border-gray-200/50 rounded-3xl p-6 shadow-sm flex flex-col gap-4">
        <h3 className="font-extrabold text-app-text text-base border-b border-gray-200/50 pb-2">
          {t('backupRestore')}
        </h3>
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Backup data */}
          <button
            onClick={handleBackup}
            className="flex-1 py-2 px-4 bg-brand-primary text-white font-extrabold text-sm rounded-full shadow-sm hover:opacity-90 transition active:scale-95 btn-tactile"
          >
            {t('backupData')}
          </button>
          
          {/* Restore data */}
          <label className="flex-1 py-2 px-4 border border-brand-primary text-brand-primary hover:bg-brand-primary/5 font-extrabold text-sm rounded-full text-center cursor-pointer transition active:scale-95 btn-tactile select-none">
            {t('restoreData')}
            <input
              type="file"
              accept=".json"
              onChange={handleRestore}
              className="hidden"
            />
          </label>
        </div>
      </section>

      {/* Toast popup */}
      {toastMessage && <Toast message={toastMessage} type={toastType} />}
    </div>
  );
};
