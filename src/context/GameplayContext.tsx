import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import type { Equation, Stage, CustomModeConstraints, WrongQuestion, GameplayContextType, ArithmeticQuestion } from '../types';
import { generateEquation } from '../math/engine/generator';
import { verifyAnswer } from '../math/engine/verifier';
import { useProfile } from './ProfileContext';
import { loadHistory, saveHistory } from '../storage/storageApi';
import { calculateQuestionStars } from '../utils/stars';

const GameplayContext = createContext<GameplayContextType | null>(null);

export const GameplayProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activeProfile, completePracticeSession } = useProfile();
  
  const [sessionActive, setSessionActive] = useState(false);
  const [gameMode, setGameMode] = useState<'focus' | 'blitz' | null>(null);
  const [activeStage, setActiveStage] = useState<Stage | null>(null);
  const [customConstraints, setCustomConstraints] = useState<CustomModeConstraints | null>(null);
  
  const [questions, setQuestions] = useState<Equation[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentAttempts, setCurrentAttempts] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  
  const [score, setScore] = useState(0);
  const [comboCount, setComboCount] = useState(0);
  
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [countdownSeconds, setCountdownSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [starsEarned, setStarsEarned] = useState(0);

  // References to keep timer intervals clean
  const timerRef = useRef<any | null>(null);
  const countdownRef = useRef<any | null>(null);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, []);

  // Helper to generate a pool of equations
  const generateEquationPool = (stage: Stage, count: number, custom?: CustomModeConstraints): Equation[] => {
    const pool: Equation[] = [];
    for (let i = 0; i < count; i++) {
      pool.push(generateEquation(stage, undefined, custom));
    }
    return pool;
  };

  const startSession = (mode: 'focus' | 'blitz', stage: Stage, custom?: CustomModeConstraints) => {
    // Stop any existing intervals
    if (timerRef.current) clearInterval(timerRef.current);
    if (countdownRef.current) clearInterval(countdownRef.current);

    setGameMode(mode);
    setActiveStage(stage);
    setCustomConstraints(custom || null);
    setScore(0);
    setComboCount(0);
    setCurrentIndex(0);
    setCurrentAttempts(0);
    setUserAnswers({});
    setStarsEarned(0);
    setIsPaused(false);

    // Focus mode starts with 10 questions. Blitz pre-generates 20 (and appends on-the-fly).
    const initialPoolSize = mode === 'focus' ? 10 : 20;
    const pool = generateEquationPool(stage, initialPoolSize, custom);
    setQuestions(pool);
    setSessionActive(true);
    startTimeRef.current = Date.now();

    if (mode === 'blitz') {
      setCountdownSeconds(3);
      setTimerSeconds(60);
      
      // Start 3-second countdown
      countdownRef.current = setInterval(() => {
        setCountdownSeconds(prev => {
          if (prev <= 1) {
            if (countdownRef.current) clearInterval(countdownRef.current);
            startGameplayTimer();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setCountdownSeconds(0);
    }
  };

  const startGameplayTimer = () => {
    startTimeRef.current = Date.now();
    timerRef.current = setInterval(() => {
      setTimerSeconds(prev => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          handleSessionCompletion(0); // time runs out
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const pauseSession = () => {
    if (gameMode === 'blitz' && !isPaused) {
      setIsPaused(true);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const resumeSession = () => {
    if (gameMode === 'blitz' && isPaused) {
      setIsPaused(false);
      startGameplayTimer();
    }
  };

  const terminateSession = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (countdownRef.current) clearInterval(countdownRef.current);
    setSessionActive(false);
    setGameMode(null);
  };

  const logIncorrectAnswerToBook = (eq: Equation) => {
    if (!activeProfile || activeProfile.id === 'guest') return;

    const historyStore = loadHistory(activeProfile.id);
    const existingIndex = historyStore.wrongQuestions.findIndex(q => q.questionId === eq.id);

    if (existingIndex !== -1) {
      historyStore.wrongQuestions[existingIndex].incorrectAttemptsCount += 1;
      historyStore.wrongQuestions[existingIndex].correctRetryCount = 0; // reset retry counter
    } else {
      const newWrong: WrongQuestion = {
        questionId: eq.id,
        questionText: eq.expression,
        correctAnswer: eq.correctAnswer,
        stage: activeStage ?? 1,
        operator: eq.operator,
        incorrectAttemptsCount: 1,
        correctRetryCount: 0,
        dateAdded: new Date().toISOString()
      };
      historyStore.wrongQuestions.push(newWrong);
    }

    saveHistory(activeProfile.id, historyStore);
  };

  const submitAnswer = (answer: string) => {
    const currentQuestion = questions[currentIndex];
    const isCorrect = verifyAnswer(currentQuestion, answer);
    const attempts = currentAttempts + 1;

    // Save answer
    setUserAnswers(prev => ({ ...prev, [currentIndex]: answer }));

    if (isCorrect) {
      const stars = calculateQuestionStars(attempts, true, comboCount);
      setStarsEarned(prev => prev + stars);
      setScore(prev => prev + 1);
      setComboCount(prev => prev + 1);
      setCurrentAttempts(0);

      // In Blitz mode, correct answer immediately advances
      if (gameMode === 'blitz') {
        // If we are getting close to the end of pre-generated questions, append 10 more
        if (currentIndex >= questions.length - 5) {
          const extra = generateEquationPool(activeStage ?? 1, 10, customConstraints || undefined);
          setQuestions(prev => [...prev, ...extra]);
        }
        
        // Auto-advance
        setCurrentIndex(prev => prev + 1);
        return { isCorrect: true, isCompleted: false };
      }

      const isCompleted = currentIndex === questions.length - 1;
      if (isCompleted) {
        handleSessionCompletion(stars);
      }
      return { isCorrect: true, isCompleted };
    } else {
      // Incorrect answer
      setCurrentAttempts(attempts);
      setComboCount(0);
      
      // Auto-save incorrect answer (PR-9.1)
      logIncorrectAnswerToBook(currentQuestion);
      return { isCorrect: false, isCompleted: false };
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setCurrentAttempts(0);
    }
  };

  const previousQuestion = () => {
    if (gameMode === 'focus' && currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setCurrentAttempts(0);
    }
  };

  const completeSessionEarly = () => {
    handleSessionCompletion(0);
  };

  const handleSessionCompletion = (lastQuestionStars = 0) => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (countdownRef.current) clearInterval(countdownRef.current);

    const duration = Math.round((Date.now() - startTimeRef.current) / 1000);
    
    // Construct questions list details
    const sessionQuestions: ArithmeticQuestion[] = questions.slice(0, currentIndex + 1).map((q, idx) => {
      const uAns = userAnswers[idx] || '';
      return {
        questionText: q.expression,
        userAnswer: uAns,
        correctAnswer: q.correctAnswer,
        isCorrect: verifyAnswer(q, uAns),
        attempts: uAns === q.correctAnswer ? 1 : 2, // simplified attempt tracking
        timestamp: new Date().toISOString()
      };
    });

    const finalStars = starsEarned + lastQuestionStars;

    // Complete session with profileContext
    completePracticeSession(
      gameMode || 'focus',
      activeStage ?? 1,
      score,
      duration,
      sessionQuestions,
      finalStars
    );

    setSessionActive(false);
  };

  return (
    <GameplayContext.Provider value={{
      sessionActive,
      gameMode,
      activeStage,
      questions,
      currentIndex,
      currentAttempts,
      userAnswers,
      score,
      comboCount,
      timerSeconds,
      countdownSeconds,
      isPaused,
      starsEarned,
      customConstraints,
      startSession,
      submitAnswer,
      nextQuestion,
      previousQuestion,
      pauseSession,
      resumeSession,
      terminateSession,
      completeSessionEarly
    }}>
      {children}
    </GameplayContext.Provider>
  );
};

export const useGameplay = () => {
  const context = useContext(GameplayContext);
  if (!context) throw new Error('useGameplay must be used within GameplayProvider');
  return context;
};
