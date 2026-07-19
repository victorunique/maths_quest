import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useSettings } from '../context/SettingsContext';
import { ActivityHeatmap } from '../components/ActivityHeatmap';
import { StrengthsGrid } from '../components/StrengthsGrid';
import { loadStatistics, loadHistory } from '../storage/storageApi';
import { createDefaultStatistics } from '../constants/defaults';

export const StatisticsPage: React.FC = () => {
  const { activeProfile } = useProfile();
  const { t, settings } = useSettings();
  const navigate = useNavigate();

  if (!activeProfile) return null;

  const statsStore = loadStatistics();
  const profileStats = statsStore.profiles[activeProfile.id] || createDefaultStatistics();

  const historyStore = loadHistory(activeProfile.id);
  const sessions = historyStore.sessions || [];

  const formatDate = (isoStr: string) => {
    return isoStr.split('T')[0];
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
          {t('statsTitle')}
        </h2>
      </div>

      {/* Global highlights cards row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-app-surface border border-gray-200/50 rounded-2xl p-4 shadow-sm text-center">
          <span className="text-[10px] font-black text-app-text-muted uppercase block mb-1">
            {t('totalSolved')}
          </span>
          <span className="text-lg font-black text-brand-primary">
            {profileStats.totalQuestionsSolved}
          </span>
        </div>

        <div className="bg-app-surface border border-gray-200/50 rounded-2xl p-4 shadow-sm text-center">
          <span className="text-[10px] font-black text-app-text-muted uppercase block mb-1">
            Correct Answers
          </span>
          <span className="text-lg font-black text-emerald-500">
            {profileStats.totalCorrectAnswers}
          </span>
        </div>

        <div className="bg-app-surface border border-gray-200/50 rounded-2xl p-4 shadow-sm text-center">
          <span className="text-[10px] font-black text-app-text-muted uppercase block mb-1">
            {t('accuracyRate')}
          </span>
          <span className="text-lg font-black text-app-text">
            {Math.round(profileStats.overallAccuracy * 100)}%
          </span>
        </div>
      </div>

      {/* Strengths breakdown */}
      <section className="bg-app-surface border border-gray-200/50 rounded-3xl p-6 shadow-sm">
        <h3 className="font-extrabold text-app-text text-sm sm:text-base border-b border-gray-200/50 pb-2 mb-4 text-left">
          📊 Operator Accuracy / Cruinneas
        </h3>
        <StrengthsGrid operatorBreakdown={profileStats.operatorBreakdown} />
      </section>

      {/* Activity Heatmap Grid */}
      <section className="bg-app-surface border border-gray-200/50 rounded-3xl p-6 shadow-sm">
        <h3 className="font-extrabold text-app-text text-sm sm:text-base border-b border-gray-200/50 pb-2 mb-4 text-left">
          📅 {t('activityHeatmap')}
        </h3>
        <ActivityHeatmap activity={profileStats.activityHeatmap} />
      </section>

      {/* Sessions history table log (PR-10.2: lists up to 30 sessions) */}
      <section className="bg-app-surface border border-gray-200/50 rounded-3xl p-6 shadow-sm">
        <h3 className="font-extrabold text-app-text text-sm sm:text-base border-b border-gray-200/50 pb-2 mb-4 text-left">
          📜 {t('sessionHistory')}
        </h3>
        
        {sessions.length > 0 ? (
          <div className="overflow-x-auto max-h-[250px] overflow-y-auto border border-gray-150 rounded-2xl shadow-inner bg-white select-none">
            <table className="w-full text-xs text-left border-collapse">
              <thead className="bg-gray-100 font-extrabold text-app-text-muted sticky top-0 border-b border-gray-150">
                <tr>
                  <th className="py-2.5 px-4">{t('historyHeaderDate')}</th>
                  <th className="py-2.5 px-4">{t('historyHeaderMode')}</th>
                  <th className="py-2.5 px-4">{t('historyHeaderStage')}</th>
                  <th className="py-2.5 px-4">{t('historyHeaderScore')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-bold text-app-text">
                {sessions.map(sess => (
                  <tr key={sess.sessionId} className="hover:bg-gray-50/50">
                    <td className="py-2.5 px-4">{formatDate(sess.timestamp)}</td>
                    <td className="py-2.5 px-4 capitalize">{sess.mode === 'focus' ? t('focusMode') : t('blitzMode')}</td>
                    <td className="py-2.5 px-4">Stage {sess.stage === 0 ? 'Custom' : sess.stage}</td>
                    <td className="py-2.5 px-4">{sess.score} / {sess.totalQuestions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs font-bold text-app-text-muted text-center py-6">
            No session logs found yet. Start practicing to generate stats!
          </p>
        )}
      </section>
    </div>
  );
};
