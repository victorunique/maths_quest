import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useSettings } from '../context/SettingsContext';
import { AchievementCard } from '../components/AchievementCard';

export const AchievementsPage: React.FC = () => {
  const { activeProfile } = useProfile();
  const { t } = useSettings();
  const navigate = useNavigate();

  // Internal confetti particle animation state for replays
  const [replayConfetti, setReplayConfetti] = useState<Array<{ id: number; left: string; color: string; size: string }>>([]);

  if (!activeProfile) return null;

  const achievements = activeProfile.achievements || [];
  const unlockedCount = achievements.filter(a => a.unlockedDate !== null).length;

  // Static list of achievement details (PRD §11.12 Table definitions)
  const achievementMeta = [
    { id: 'first_steps', titleEN: 'First Steps', titleGA: 'Céad Chéim', descEN: 'Answer the first question correctly', descGA: 'Freagair an chéad cheist i gceart', reward: 5, icon: '🏁' },
    { id: 'century', titleEN: 'Century Solver', titleGA: 'Réititheoir Céid', descEN: 'Solve 100 questions in total', descGA: 'Réitigh 100 ceist san iomlán', reward: 20, icon: '💯' },
    { id: 'millennium', titleEN: 'Millennium Legend', titleGA: 'Finscéal an Mhíle', descEN: 'Solve 1,000 questions in total', descGA: 'Réitigh 1,000 ceist san iomlán', reward: 50, icon: '👑' },
    { id: 'perfect_focus', titleEN: 'Perfect Focus', titleGA: 'Fócas Foirfe', descEN: 'Score 10/10 in a Focus Mode session', descGA: 'Scóráil 10/10 i seisiún Mhód Fócais', reward: 15, icon: '🎯' },
    { id: 'blitz_master', titleEN: 'Blitz Master', titleGA: 'Máistir Blitz', descEN: 'Answer 20+ questions correctly in a Blitz session', descGA: 'Freagair 20+ ceist i gceart i seisiún Blitz', reward: 20, icon: '⚡' },
    { id: 'division_hero', titleEN: 'Division Hero', titleGA: 'Laoch na Roinnte', descEN: 'Answer 50 division questions correctly', descGA: 'Freagair 50 ceist roinnte i gceart', reward: 15, icon: '➗' },
    { id: 'square_genius', titleEN: 'Square Genius', titleGA: 'Gineadóir Cearnógach', descEN: 'Answer 30 indices questions correctly', descGA: 'Freagair 30 ceist innéacsanna i gceart', reward: 15, icon: '🧮' },
    { id: 'week_warrior', titleEN: 'Week Warrior', titleGA: 'Laoch na Seachtaine', descEN: 'Maintain a 7-day practice streak', descGA: 'Coinnigh stiallas cleachtaidh 7 lá', reward: 25, icon: '🔥' },
    { id: 'monthly_champion', titleEN: 'Monthly Champion', titleGA: 'Seaimpín na Míosa', descEN: 'Maintain a 30-day practice streak', descGA: 'Coinnigh stiallas cleachtaidh 30 lá', reward: 50, icon: '🏆' },
    { id: 'star_collector', titleEN: 'Star Collector', titleGA: 'Bailitheoir Réaltaí', descEN: 'Accumulate 100 total stars earned (lifetime)', descGA: 'Bailigh 100 réalta san iomlán (saolré)', reward: 10, icon: '⭐' },
    { id: 'theme_collector', titleEN: 'Theme Collector', titleGA: 'Bailitheoir Téamaí', descEN: 'Unlock all 5 purchasable themes', descGA: 'Díghlasáil gach ceann de na 5 théama inchannaigh', reward: 30, icon: '🎨' }
  ];

  const handleConfettiReplay = () => {
    const colors = ['bg-rose-400', 'bg-sky-400', 'bg-amber-400', 'bg-emerald-400', 'bg-purple-400', 'bg-pink-400'];
    const particles = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: `${Math.random() * 8 + 6}px`
    }));
    setReplayConfetti(particles);
    setTimeout(() => setReplayConfetti([]), 3000);
  };

  return (
    <div className="flex flex-col gap-6 w-full py-4 select-none max-w-lg mx-auto relative animate-fadeIn">
      {/* Replay Confetti Particles */}
      {replayConfetti.map(p => (
        <div
          key={p.id}
          className={`confetti-particle absolute ${p.color}`}
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            borderRadius: '50%'
          }}
        />
      ))}

      {/* Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/')} 
          className="w-10 h-10 bg-app-surface border border-gray-200/50 rounded-full flex items-center justify-center text-lg hover:bg-gray-100 transition active:scale-90 font-bold"
        >
          ←
        </button>
        <h2 className="text-2xl font-black text-app-text tracking-tight">
          {t('achievements')}
        </h2>
      </div>

      {/* Unlocked counter summary banner */}
      <div className="bg-app-surface border border-gray-200/50 rounded-3xl p-5 shadow-sm text-center">
        <span className="font-extrabold text-sm text-app-text-muted block mb-1">
          Gallery Progress / Dul Chun Cinn
        </span>
        <span className="font-black text-2xl text-brand-primary">
          {unlockedCount} / {achievementMeta.length} {t('achievements')}
        </span>
      </div>

      {/* Achievements card listing grid (Responsive: Mobile 1-col, Tablet 2-col per screen-specs!) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {achievementMeta.map(meta => {
          const matchingUnlock = achievements.find(a => a.achievementId === meta.id);
          const unlockedDate = matchingUnlock ? matchingUnlock.unlockedDate : null;

          return (
            <AchievementCard
              key={meta.id}
              id={meta.id}
              title={t('appName') === 'Tóir Matamaitice' ? meta.titleGA : meta.titleEN}
              description={t('appName') === 'Tóir Matamaitice' ? meta.descGA : meta.descEN}
              unlockedDate={unlockedDate}
              reward={meta.reward}
              icon={meta.icon}
              onClickUnlock={handleConfettiReplay}
            />
          );
        })}
      </div>
    </div>
  );
};
