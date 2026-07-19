import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useSettings } from '../context/SettingsContext';
import { ActivityHeatmap } from '../components/ActivityHeatmap';
import { StrengthsGrid } from '../components/StrengthsGrid';
import { loadStatistics } from '../storage/storageApi';
import { createDefaultStatistics } from '../constants/defaults';

export const DashboardPage: React.FC = () => {
  const { activeProfile } = useProfile();
  const { t } = useSettings();
  const navigate = useNavigate();

  if (!activeProfile) return null;

  // Load stats
  const statsStore = loadStatistics();
  const profileStats = statsStore.profiles[activeProfile.id] || createDefaultStatistics();

  const getGreeting = () => {
    return activeProfile.nickname === 'Guest' 
      ? 'Fáilte! Welcome, Guest!' 
      : `Hi, ${activeProfile.nickname}! 👋`;
  };

  const navItems = [
    { path: '/select-stage', label: t('startJourney'), icon: '🚀', desc: 'Practice Focus or Blitz Mode', highlight: true },
    { path: '/wrong-questions', label: t('wrongQuestions'), icon: '📚', desc: 'Retry questions you got wrong' },
    { path: '/shop', label: t('starShop'), icon: '🛍️', desc: 'Buy themes and avatars' },
    { path: '/achievements', label: t('achievements'), icon: '🏆', desc: 'View unlocked achievements' },
    { path: '/statistics', label: t('statistics'), icon: '📊', desc: 'Detailed progress metrics' },
    { path: '/settings', label: t('settings'), icon: '⚙️', desc: 'Language and accessibility' }
  ];

  return (
    <div className="flex flex-col gap-8 w-full py-4 select-none animate-fadeIn">
      {/* Welcome greeting banner */}
      <div className="text-center sm:text-left">
        <h2 className="text-3xl font-black text-app-text tracking-tight mb-2">
          {getGreeting()}
        </h2>
        <p className="text-app-text-muted text-sm sm:text-base font-medium">
          {activeProfile.nickname === 'Guest' 
            ? 'Practice math skills ephemeral mode. Stars and progress won\'t be saved permanently.'
            : 'Ready to earn stars and unlock cool rewards? Choose a screen below!'}
        </p>
      </div>

      {/* Grid of cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {navItems.map(item => {
          const isHigh = item.highlight;
          const bgClass = isHigh 
            ? 'bg-brand-primary text-white border-brand-primary border-2 shadow-md shadow-brand-primary/10 hover:opacity-95' 
            : 'bg-app-surface border border-gray-200/50 hover:border-brand-primary/50 text-app-text';
          const textClass = isHigh ? 'text-white/95' : 'text-app-text-muted';

          return (
            <div
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`p-5 rounded-3xl cursor-pointer hover:scale-[1.03] transition duration-200 shadow-sm flex flex-col justify-between items-start text-left min-h-[130px] ${bgClass}`}
            >
              <div className="flex justify-between items-center w-full mb-2">
                <span className="text-3xl">{item.icon}</span>
                {isHigh && (
                  <span className="text-[10px] font-black uppercase tracking-wider bg-white text-brand-primary px-2.5 py-0.5 rounded-full shadow-sm">
                    Let's Go
                  </span>
                )}
              </div>
              <div>
                <h3 className="font-extrabold text-base sm:text-lg mb-1 leading-snug">
                  {item.label}
                </h3>
                <p className={`text-xs font-medium leading-relaxed ${textClass}`}>
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Statistics Strengths overview (Only if not Guest and has answered questions) */}
      {activeProfile.id !== 'guest' && profileStats.totalQuestionsSolved > 0 && (
        <section className="bg-app-surface border border-gray-200/50 rounded-3xl p-6 shadow-sm">
          <h3 className="font-extrabold text-app-text text-base sm:text-lg border-b border-gray-200/50 pb-2 mb-4 text-left">
            📈 {t('statsTitle')}
          </h3>
          <StrengthsGrid operatorBreakdown={profileStats.operatorBreakdown} />
        </section>
      )}

      {/* Activity Heatmap Grid (Only if not Guest) */}
      {activeProfile.id !== 'guest' && (
        <section className="bg-app-surface border border-gray-200/50 rounded-3xl p-6 shadow-sm">
          <h3 className="font-extrabold text-app-text text-base sm:text-lg border-b border-gray-200/50 pb-2 mb-4 text-left">
            📅 {t('activityHeatmap')}
          </h3>
          <ActivityHeatmap activity={profileStats.activityHeatmap} />
        </section>
      )}
    </div>
  );
};
