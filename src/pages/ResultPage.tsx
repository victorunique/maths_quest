import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameplay } from '../context/GameplayContext';
import { useSettings } from '../context/SettingsContext';
import { TrophyBadge } from '../components/TrophyBadge';

export const ResultPage: React.FC = () => {
  const { 
    gameMode, 
    activeStage, 
    score, 
    questions, 
    starsEarned, 
    customConstraints,
    startSession 
  } = useGameplay();
  
  const { t } = useSettings();
  const navigate = useNavigate();

  // CSS Confetti particle state
  const [confetti, setConfetti] = useState<Array<{ id: number; left: string; color: string; delay: string; size: string }>>([]);

  useEffect(() => {
    // Generate falling confetti particles on load if score is high
    if (score >= 8) {
      const colors = ['bg-rose-400', 'bg-sky-400', 'bg-amber-400', 'bg-emerald-400', 'bg-purple-400', 'bg-pink-400'];
      const particles = Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: `${Math.random() * 2}s`,
        size: `${Math.random() * 8 + 6}px`
      }));
      setConfetti(particles);
    }
  }, [score]);

  // Fallback if accessed without gameplay session
  if (!gameMode) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center animate-fadeIn select-none max-w-sm mx-auto my-12">
        <span className="text-6xl mb-4">🦉</span>
        <h3 className="text-xl font-bold text-app-text mb-4">No completed practice session found.</h3>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-brand-primary text-white rounded-full font-bold shadow active:translate-y-1 transition"
        >
          {t('returnToHub')}
        </button>
      </div>
    );
  }

  const handleReplay = () => {
    startSession(gameMode, activeStage ?? 1, customConstraints || undefined);
    navigate('/gameplay');
  };

  const getTrophyScore = () => {
    // For blitz, score can exceed 10. For focus, it is capped at 10.
    return gameMode === 'blitz' ? (score >= 20 ? 10 : score >= 10 ? 8 : 5) : score;
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-md mx-auto py-6 select-none relative animate-fadeIn">
      {/* CSS Confetti Overlay */}
      {confetti.map(p => (
        <div
          key={p.id}
          className={`confetti-particle absolute ${p.color}`}
          style={{
            left: p.left,
            animationDelay: p.delay,
            width: p.size,
            height: p.size,
            borderRadius: '50%'
          }}
        />
      ))}

      {/* Page Title */}
      <h1 className="text-3xl font-black text-brand-primary tracking-tight text-center">
        {t('questComplete')}
      </h1>

      {/* Trophy Badge */}
      <div className="flex justify-center my-2">
        <TrophyBadge score={getTrophyScore()} />
      </div>

      {/* Stats Table Card */}
      <div className="bg-app-surface border border-gray-200/50 rounded-3xl p-6 shadow-sm flex flex-col gap-4">
        <h3 className="font-extrabold text-app-text text-sm text-center uppercase tracking-wide text-app-text-muted">
          Session Summary / Achoimre Seisiún
        </h3>

        <div className="flex flex-col gap-3">
          {[
            { label: t('accuracy'), val: `${Math.round((score / Math.max(1, questions.length)) * 100)}%`, icon: '🎯' },
            { label: t('starsEarned'), val: `⭐ ${Math.round(starsEarned * 10) / 10}`, icon: '⭐', color: 'text-amber-500 font-black' },
            { label: 'Correct Answers', val: `${score} / ${questions.length}`, icon: '✓' }
          ].map((row, idx) => (
            <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
              <span className="font-bold text-sm text-app-text-muted flex items-center gap-2">
                <span>{row.icon}</span>
                <span>{row.label}</span>
              </span>
              <span className={`text-sm font-extrabold ${row.color || 'text-app-text'}`}>
                {row.val}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Practice CTAs */}
      <div className="flex flex-col gap-2 mt-4">
        <button
          onClick={handleReplay}
          className="w-full py-3 bg-brand-primary text-white font-extrabold text-sm sm:text-base rounded-full shadow hover:opacity-95 transition active:scale-95 btn-tactile"
        >
          🔄 {t('playAgain')}
        </button>
        <button
          onClick={() => navigate('/')}
          className="w-full py-3 border border-gray-300 text-app-text-muted font-bold text-sm sm:text-base rounded-full hover:bg-gray-50 transition active:scale-95 btn-tactile"
        >
          🏠 {t('returnToHub')}
        </button>
      </div>
    </div>
  );
};
