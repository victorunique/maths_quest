import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useSettings } from '../context/SettingsContext';
import { MistakeCard } from '../components/MistakeCard';
import { loadHistory, saveHistory } from '../storage/storageApi';
import type { WrongQuestion, Operator } from '../types';
import { verifyAnswer } from '../math/engine/verifier';
import { CustomKeyboard } from '../components/CustomKeyboard';
import { AnswerDisplay } from '../components/AnswerDisplay';

export const WrongQuestionBookPage: React.FC = () => {
  const { activeProfile } = useProfile();
  const { t } = useSettings();
  const navigate = useNavigate();

  if (!activeProfile) return null;

  // States
  const [history, setHistory] = useState(() => loadHistory(activeProfile.id));
  const [filterOp, setFilterOp] = useState<string>('all');
  
  // Practice states
  const [practiceItem, setPracticeItem] = useState<WrongQuestion | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [isCorrectFeedback, setIsCorrectFeedback] = useState<boolean | null>(null);
  const [shakeTrigger, setShakeTrigger] = useState(false);

  const wrongQuestions = history.wrongQuestions || [];

  // Filter mistakes
  const filteredMistakes = wrongQuestions.filter(item => {
    if (filterOp === 'all') return true;
    return item.operator === filterOp;
  });

  const handleStartPractice = (item: WrongQuestion) => {
    setPracticeItem(item);
    setUserAnswer('');
    setIsCorrectFeedback(null);
  };

  const handleKeyPress = (key: string) => {
    if (!practiceItem) return;

    if (key === 'BACKSPACE') {
      setUserAnswer(prev => {
        if (prev.endsWith(' R ')) return prev.slice(0, -3);
        if (prev.endsWith(' R')) return prev.slice(0, -2);
        return prev.slice(0, -1);
      });
      return;
    }

    if (key === 'ENTER') {
      handleSubmitAnswer();
      return;
    }

    if (userAnswer.replace(/\s+/g, '').length >= 6) return;

    if (key === 'R') {
      setUserAnswer(prev => prev.includes('R') ? prev : `${prev} R `);
      return;
    }
    if (key === '-') {
      setUserAnswer(prev => prev.includes('-') ? prev : `-${prev}`);
      return;
    }
    if (key === '.') {
      setUserAnswer(prev => prev.includes('.') ? prev : `${prev}.`);
      return;
    }

    setUserAnswer(prev => prev + key);
  };

  const handleSubmitAnswer = () => {
    if (!practiceItem) return;

    const clean = userAnswer.trim();
    if (!clean) {
      setShakeTrigger(true);
      return;
    }

    // Mock equation format to run verifyAnswer
    const mockEq = {
      id: practiceItem.questionId,
      expression: practiceItem.questionText,
      latexExpression: practiceItem.questionText,
      correctAnswer: practiceItem.correctAnswer,
      operands: [],
      operator: practiceItem.operator
    };

    const isCorrect = verifyAnswer(mockEq, clean);
    setIsCorrectFeedback(isCorrect);

    const historyStore = loadHistory(activeProfile.id);
    const itemIndex = historyStore.wrongQuestions.findIndex(q => q.questionId === practiceItem.questionId);

    if (itemIndex !== -1) {
      if (isCorrect) {
        // Increment correct retry count
        const newCount = historyStore.wrongQuestions[itemIndex].correctRetryCount + 1;
        if (newCount >= 2) {
          // Solved correctly twice in a row: auto-remove (PR-9.3)
          historyStore.wrongQuestions.splice(itemIndex, 1);
        } else {
          historyStore.wrongQuestions[itemIndex].correctRetryCount = newCount;
        }
      } else {
        // Incorrect retry: reset streak counter to 0
        historyStore.wrongQuestions[itemIndex].correctRetryCount = 0;
      }
      
      saveHistory(activeProfile.id, historyStore);
      setHistory(historyStore);
    }

    setTimeout(() => {
      setPracticeItem(null);
      setUserAnswer('');
      setIsCorrectFeedback(null);
    }, 1200);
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
          {t('wrongQuestions')}
        </h2>
      </div>

      <p className="text-app-text-muted text-xs sm:text-sm font-medium leading-relaxed text-center">
        {t('mistakesDesc')}
      </p>

      {/* Operator Filter Selector dropdown/pills */}
      <div className="flex gap-2 overflow-x-auto py-1 scrollbar-none select-none">
        {[
          { key: 'all', label: t('filterAll') },
          { key: 'addition', label: t('addition') },
          { key: 'subtraction', label: t('subtraction') },
          { key: 'multiplication', label: t('multiplication') },
          { key: 'division', label: t('division') },
          { key: 'indices', label: t('indices') }
        ].map(filter => (
          <button
            key={filter.key}
            onClick={() => setFilterOp(filter.key)}
            className={`py-1.5 px-4 font-bold text-xs rounded-full border transition shrink-0 ${
              filterOp === filter.key
                ? 'bg-brand-primary border-brand-primary text-white scale-105 shadow-sm'
                : 'bg-app-surface border-gray-200/50 text-app-text-muted hover:border-brand-primary/30'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Grid of Mistake Cards */}
      {filteredMistakes.length > 0 ? (
        <div className="flex flex-col gap-3">
          {filteredMistakes.map(item => (
            <MistakeCard
              key={item.questionId}
              mistake={item}
              onPractice={handleStartPractice}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center bg-app-surface border border-gray-200/50 rounded-3xl p-6 shadow-sm">
          <span className="text-6xl mb-4">🦉🎉</span>
          <h3 className="text-lg font-black text-emerald-600 mb-1">{t('allClear')}</h3>
          <p className="text-app-text-muted text-xs font-bold">No mistakes logged under this category.</p>
        </div>
      )}

      {/* Practice Interactive Modal */}
      {practiceItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/45 backdrop-blur-md" onClick={() => setPracticeItem(null)} />
          
          <div className="relative bg-app-surface w-full max-w-[340px] rounded-[32px] p-6 shadow-2xl border border-gray-200/50 flex flex-col items-center text-center animate-scaleUp">
            <h3 className="text-lg font-black text-app-text mb-2">Practice Mistake</h3>
            
            {/* Feedback alert */}
            {isCorrectFeedback !== null && (
              <span className={`text-sm font-black uppercase mb-2 ${isCorrectFeedback ? 'text-emerald-500' : 'text-rose-500'}`}>
                {isCorrectFeedback ? t('correct') : t('incorrect')}
              </span>
            )}

            <AnswerDisplay
              expression={practiceItem.questionText}
              userAnswer={userAnswer}
              isIncorrectAttempt={shakeTrigger}
              onClearEmptySubmit={() => setShakeTrigger(false)}
            />

            {/* Custom Keyboard for retry */}
            <div className="mt-4">
              <CustomKeyboard
                stage={practiceItem.stage}
                onKeyPress={handleKeyPress}
                disabled={isCorrectFeedback !== null}
              />
            </div>

            {/* Submit Actions */}
            <div className="flex gap-2 w-full mt-4">
              <button
                onClick={() => setPracticeItem(null)}
                className="flex-1 py-2 border border-gray-300 rounded-full font-bold text-xs text-app-text-muted transition"
              >
                {t('cancel')}
              </button>
              <button
                onClick={handleSubmitAnswer}
                disabled={isCorrectFeedback !== null}
                className="flex-1 py-2 bg-brand-primary text-white font-extrabold text-xs rounded-full shadow transition"
              >
                {t('submit')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
