import type { AppSettings, ProfileStatistics } from '../types';

export const STORAGE_KEYS = {
  profiles: 'maths_app_profiles',
  historyPrefix: 'maths_app_history_',
  settings: 'maths_app_settings',
  shop: 'maths_app_shop',
  statistics: 'maths_app_statistics'
};

export const DEFAULT_SETTINGS: AppSettings = {
  language: 'en',
  accessibility: {
    largeText: false,
    highContrast: false,
    dyslexiaFont: false,
    reducedMotion: false,
    creamBackground: false
  }
};

export const createDefaultStatistics = (): ProfileStatistics => ({
  totalQuestionsSolved: 0,
  totalCorrectAnswers: 0,
  overallAccuracy: 0,
  operatorBreakdown: {
    addition: { totalQuestions: 0, totalCorrect: 0 },
    subtraction: { totalQuestions: 0, totalCorrect: 0 },
    multiplication: { totalQuestions: 0, totalCorrect: 0 },
    division: { totalQuestions: 0, totalCorrect: 0 },
    indices: { totalQuestions: 0, totalCorrect: 0 },
    bomdas: { totalQuestions: 0, totalCorrect: 0 }
  },
  activityHeatmap: {}
});

export const INITIAL_ACHIEVEMENTS = [
  { achievementId: 'first_steps', unlockedDate: null },
  { achievementId: 'century', unlockedDate: null },
  { achievementId: 'millennium', unlockedDate: null },
  { achievementId: 'perfect_focus', unlockedDate: null },
  { achievementId: 'blitz_master', unlockedDate: null },
  { achievementId: 'division_hero', unlockedDate: null },
  { achievementId: 'square_genius', unlockedDate: null },
  { achievementId: 'week_warrior', unlockedDate: null },
  { achievementId: 'monthly_champion', unlockedDate: null },
  { achievementId: 'star_collector', unlockedDate: null },
  { achievementId: 'theme_collector', unlockedDate: null }
];
