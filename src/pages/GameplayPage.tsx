import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameplay } from '../context/GameplayContext';
import { useSettings } from '../context/SettingsContext';
import { MascotPanel } from '../components/MascotPanel';
import type { MascotState } from '../components/MascotPanel';
import { AnswerDisplay } from '../components/AnswerDisplay';
import { CustomKeyboard } from '../components/CustomKeyboard';
import { ProgressBar } from '../components/ProgressBar';
import { BlitzTimer } from '../components/BlitzTimer';
import { HintPanel } from '../components/HintPanel';
import { Modal } from '../components/Modal';
import { getHint } from '../math/hints/hintGenerator';
import type { Hint } from '../types';

export const GameplayPage: React.FC = () => {
  const {
    sessionActive,
    gameMode,
    activeStage,
    questions,
    currentIndex,
    currentAttempts,
    userAnswers,
    comboCount,
    timerSeconds,
    countdownSeconds,
    isPaused,
    starsEarned,
    submitAnswer,
    nextQuestion,
    previousQuestion,
    pauseSession,
    resumeSession,
    terminateSession
  } = useGameplay();

  const { t } = useSettings();
  const navigate = useNavigate();

  // Internal states
  const [draftAnswer, setDraftAnswer] = useState('');
  const [mascotState, setMascotState] = useState<MascotState>('thinking');
  const [isHintOpen, setIsHintOpen] = useState(false);
  const [isQuitModalOpen, setIsQuitModalOpen] = useState(false);
  const [isKeyboardLocked, setIsKeyboardLocked] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(false);

  // Focus Mode tracking correct state per index
  const [correctMap, setCorrectMap] = useState<Record<number, boolean | null>>({});

  // Sync draft answers when navigating between questions in Focus Mode
  useEffect(() => {
    if (gameMode === 'focus') {
      setDraftAnswer(userAnswers[currentIndex] || '');
      setMascotState('thinking');
      setIsHintOpen(false);
    }
  }, [currentIndex, gameMode, userAnswers]);

  // Navigate to results screen when session finishes
  useEffect(() => {
    if (!sessionActive && gameMode) {
      navigate('/results');
    }
  }, [sessionActive, gameMode, navigate]);

  // Generate current visual clue
  const currentQuestion = questions[currentIndex];
  const activeHint: Hint | null = currentQuestion ? getHint(currentQuestion, currentAttempts) : null;

  // Automatically open Hint Panel if user fails twice (attempts >= 2)
  useEffect(() => {
    if (currentAttempts >= 2) {
      setIsHintOpen(true);
      setMascotState('puzzled');
    }
  }, [currentAttempts]);

  if (!currentQuestion) return null;

  const handleKeyPress = (key: string) => {
    if (isKeyboardLocked || isPaused || countdownSeconds > 0) return;

    if (key === 'BACKSPACE') {
      setDraftAnswer(prev => {
        // Pop last character (handle remainder spacing " R " as single token)
        if (prev.endsWith(' R ')) return prev.slice(0, -3);
        if (prev.endsWith(' R')) return prev.slice(0, -2);
        return prev.slice(0, -1);
      });
      return;
    }

    if (key === 'ENTER') {
      handleSubmit();
      return;
    }

    // 6-character limit enforcement (PR-8.3)
    if (draftAnswer.replace(/\s+/g, '').length >= 6) {
      return;
    }

    if (key === 'R') {
      // Append remainder symbol (allow only once)
      setDraftAnswer(prev => {
        if (prev.includes('R') || prev.length === 0) return prev;
        return `${prev} R `;
      });
      return;
    }

    if (key === '-') {
      // Allow negative sign at start (once)
      setDraftAnswer(prev => {
        if (prev.includes('-')) return prev;
        return `-${prev}`;
      });
      return;
    }

    if (key === '.') {
      // Allow decimal point (once)
      setDraftAnswer(prev => {
        if (prev.includes('.') || prev.endsWith(' ')) return prev;
        return `${prev}.`;
      });
      return;
    }

    // Standard digit key
    setDraftAnswer(prev => prev + key);
  };

  const handleSubmit = () => {
    const clean = draftAnswer.trim();
    if (!clean) {
      // Trigger empty submit shake (micro-interaction)
      setShakeTrigger(true);
      return;
    }

    setIsKeyboardLocked(true);
    const { isCorrect } = submitAnswer(clean);

    if (isCorrect) {
      setMascotState('celebrating');
      setCorrectMap(prev => ({ ...prev, [currentIndex]: true }));
      setIsHintOpen(false);

      // Simple delay before advancing
      setTimeout(() => {
        setDraftAnswer('');
        setMascotState('thinking');
        setIsKeyboardLocked(false);
      }, 1000);
    } else {
      setMascotState('puzzled');
      setShakeTrigger(true);
      setCorrectMap(prev => ({ ...prev, [currentIndex]: false }));
      setIsKeyboardLocked(false);
    }
  };

  const handleQuitSession = () => {
    terminateSession();
    navigate('/select-stage');
  };

  return (
    <div className="flex flex-col gap-4 w-full py-4 select-none relative animate-fadeIn max-w-lg mx-auto">
      {/* Top Header controls */}
      <div className="flex items-center justify-between border-b border-gray-200/50 pb-3">
        {/* Quit button */}
        <button
          onClick={() => setIsQuitModalOpen(true)}
          className="py-1.5 px-4 border border-rose-200 text-rose-500 hover:bg-rose-50 rounded-full font-extrabold text-xs sm:text-sm transition active:scale-95 btn-tactile"
        >
          ✕ {t('quit')}
        </button>

        {/* Blitz circular timer OR Focus page counter */}
        {gameMode === 'blitz' ? (
          <div className="flex items-center gap-3">
            {/* Combo tag */}
            {comboCount >= 5 && (
              <span className="animate-pulse bg-amber-500 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-full">
                Combo x{comboCount}
              </span>
            )}
            <BlitzTimer seconds={timerSeconds} />
          </div>
        ) : (
          <div className="font-black text-sm text-app-text-muted">
            {t('question')} {currentIndex + 1} {t('questionOf')} {questions.length}
          </div>
        )}

        {/* Stars balance counter */}
        <div className="flex items-center gap-1 font-extrabold text-sm text-amber-500 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
          <span>⭐</span>
          <span>{Math.round(starsEarned * 10) / 10}</span>
        </div>
      </div>

      {/* 3-Second Countdown Overlay for Blitz Mode (E2E-BLITZ-SPRINT-01) */}
      {gameMode === 'blitz' && countdownSeconds > 0 && (
        <div className="absolute inset-0 z-30 bg-app-surface/95 flex flex-col items-center justify-center text-center select-none">
          <span className="text-sm font-black text-brand-primary uppercase tracking-widest mb-4">
            {t('ready')}
          </span>
          <span className="text-7xl font-black text-app-text animate-ping">
            {countdownSeconds}
          </span>
        </div>
      )}

      {/* Play screen content */}
      <div className="flex flex-col gap-6 items-center">
        {/* Mascot bubble panel */}
        <MascotPanel state={mascotState} className="mt-2" />

        {/* ProgressBar navigation (Focus Mode only) */}
        {gameMode === 'focus' && (
          <ProgressBar
            total={questions.length}
            currentIndex={currentIndex}
            userAnswers={userAnswers}
            correctAnswersMap={correctMap}
            onSelectIndex={nextQuestion} // allow skipping/clicking
          />
        )}

        {/* Equation displays */}
        <AnswerDisplay
          expression={currentQuestion.expression}
          userAnswer={draftAnswer}
          isIncorrectAttempt={shakeTrigger}
          onClearEmptySubmit={() => setShakeTrigger(false)}
        />

        {/* Bottom manual controls (Skip / Prev / Submit) */}
        {gameMode && (
          <div className="flex gap-3 justify-center w-full max-w-[280px] sm:max-w-[340px]">
            {gameMode === 'focus' && (
              <button
                onClick={previousQuestion}
                disabled={currentIndex === 0}
                className="flex-1 py-2 px-3 border border-gray-300 rounded-full font-bold text-xs text-app-text hover:bg-gray-50 transition active:scale-95 disabled:opacity-50 btn-tactile"
              >
                ← {t('back')}
              </button>
            )}
            
            <button
              onClick={handleSubmit}
              disabled={isKeyboardLocked}
              className="flex-1 py-2 px-3 bg-brand-primary text-white font-extrabold text-xs rounded-full shadow hover:opacity-90 transition active:scale-95 btn-tactile"
            >
              {t('submit')}
            </button>

            {gameMode === 'focus' && (
              <button
                onClick={nextQuestion}
                disabled={currentIndex === questions.length - 1}
                className="flex-1 py-2 px-3 border border-gray-300 rounded-full font-bold text-xs text-app-text hover:bg-gray-50 transition active:scale-95 disabled:opacity-50 btn-tactile"
              >
                {t('next')} →
              </button>
            )}
          </div>
        )}

        {/* Custom Touch Keyboard */}
        <CustomKeyboard
          stage={activeStage ?? 1}
          onKeyPress={handleKeyPress}
          disabled={isKeyboardLocked || isPaused || countdownSeconds > 0}
        />
      </div>

      {/* Slide-in Scaffolding Clues Panel */}
      <HintPanel
        hint={activeHint}
        isOpen={isHintOpen}
        onClose={() => setIsHintOpen(false)}
      />

      {/* Quit practice modal dialog */}
      <Modal
        isOpen={isQuitModalOpen}
        title={t('quitTitle')}
        cancelText={t('cancel')}
        confirmText={t('quit')}
        onClose={() => setIsQuitModalOpen(false)}
        onConfirm={handleQuitSession}
        confirmButtonClass="bg-rose-500 text-white"
      >
        {t('quitConfirm')}
      </Modal>

      {/* Paused Screen Overlay (Blitz Mode only) */}
      {gameMode === 'blitz' && isPaused && (
        <div className="fixed inset-0 z-40 bg-black/35 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-app-surface max-w-[280px] w-full rounded-3xl p-6 shadow-2xl border text-center flex flex-col items-center gap-4">
            <span className="text-4xl animate-pulse">Sos / Paused</span>
            <button
              onClick={resumeSession}
              className="w-full py-2.5 bg-brand-primary text-white font-extrabold text-sm rounded-full transition active:scale-95 btn-tactile shadow"
            >
              {t('resume')}
            </button>
          </div>
        </div>
      )}

      {/* Pause trigger button floating inside screen for Blitz Mode */}
      {gameMode === 'blitz' && countdownSeconds === 0 && !isPaused && (
        <button
          onClick={pauseSession}
          className="fixed bottom-4 right-4 w-12 h-12 bg-app-surface border border-gray-200/50 rounded-full flex items-center justify-center shadow-lg text-lg hover:bg-gray-150 transition active:scale-90 z-20"
          aria-label="Pause Blitz Session"
        >
          ⏸️
        </button>
      )}
    </div>
  );
};
