export type Stage = 1 | 2 | 3 | 4 | 0; // 0 represents Custom Stage

export type Operator = 'addition' | 'subtraction' | 'multiplication' | 'division' | 'indices' | 'bomdas';

export type CustomModeDifficulty = 'easy' | 'normal' | 'hard' | 'expert';

export interface Equation {
  id: string;              // Unique string representation (typically a hash or unique combo)
  expression: string;      // Human-readable expression (e.g. "3 + 4", "18 R 5")
  latexExpression: string; // LaTeX formatted representation for visual rendering
  correctAnswer: string;   // Normalized string representation of answer (e.g., "7", "3 R 3", "2.5")
  operands: number[];      // Operands used in the calculation
  operator: Operator;      // Major operator type
}

export interface CustomModeConstraints {
  operators: Operator[];
  minOperandValue: number;
  maxOperandValue: number;
  allowNegatives: boolean;
  allowDecimals: boolean;
  allowRemainders: boolean;
  allowIndices: boolean;
  difficulty: CustomModeDifficulty; // Added per user instruction
}

export interface AppSettings {
  language: 'en' | 'ga'; // English or Irish (Gaeilge)
  accessibility: {
    largeText: boolean;        // Enlarged text sizes
    highContrast: boolean;     // High contrast theme override
    dyslexiaFont: boolean;     // Dyslexia-friendly font face (Verdana)
    reducedMotion: boolean;    // Disable transitional page/modal animations
    creamBackground: boolean;  // Warm cream background (#F4F1EA)
  };
}

export interface ProfileAchievement {
  achievementId: string;       // Matches PRD achievement list IDs
  unlockedDate: string | null; // ISO 8601 Timestamp when unlocked, null if locked
}

export interface Profile {
  id: string;                  // Unique UUID v4
  nickname: string;            // Display name (max 12 characters)
  avatar: string;              // Key of selected avatar asset (e.g. 'astronaut')
  theme: string;               // Key of active theme CSS variable (e.g. 'space')
  streak: number;              // Current daily practice streak count
  bestStreak: number;          // All-time highest streak count
  stars: number;               // Profile-specific virtual currency balance
  totalStarsEarned: number;    // Lifetime total stars earned (for achievements, never decremented)
  unlockedAvatars: string[];   // Array of unlocked avatar identifiers
  unlockedThemes: string[];    // Array of unlocked theme identifiers
  achievements: ProfileAchievement[]; // Achievements tracked per profile
  lastPracticeDate: string | null; // ISO Date string (YYYY-MM-DD) of the last completed session
  createdDate: string;         // ISO 8601 Timestamp of profile creation
}

export interface ArithmeticQuestion {
  questionText: string;        // Formatted equation (e.g., "12 x 8", "5^2", "12 R 3")
  userAnswer: string;          // User input value (e.g., "96", "25", "4 R 0")
  correctAnswer: string;       // Calculated correct answer
  isCorrect: boolean;          // Whether the question was solved correctly
  attempts: number;            // Total attempts before submission
  timestamp: string;           // ISO 8601 Timestamp of when the question was completed
}

export interface SessionHistoryEntry {
  sessionId: string;           // Unique UUID v4
  mode: 'focus' | 'blitz';     // Gameplay mode
  stage: Stage;                // Selected difficulty stage
  timestamp: string;           // ISO 8601 Timestamp of session completion
  durationSeconds: number;     // Total active time spent on the session
  score: number;               // Number of correct answers
  totalQuestions: number;      // Total questions answered (always 10 for focus mode)
  starsEarned: number;         // Stars awarded for this session
  questions: ArithmeticQuestion[]; // Detail of questions asked in this session
}

export interface WrongQuestion {
  questionId: string;          // Unique ID of the wrong question (expression based)
  questionText: string;        // Formatted equation (e.g., "15 R 4")
  correctAnswer: string;       // Target correct answer
  stage: Stage;                // Stage the question was generated for
  operator: Operator;
  incorrectAttemptsCount: number; // Number of times failed in game modes
  correctRetryCount: number;   // Number of consecutive correct retries (max 2 to remove)
  dateAdded: string;           // ISO 8601 Timestamp when first logged
}

export interface ProfileHistoryStore {
  sessions: SessionHistoryEntry[]; // Retains a maximum of 30 entries
  wrongQuestions: WrongQuestion[]; // Wrong Question Book
}

export interface ShopItem {
  id: string;                  // Unique item identifier
  type: 'avatar' | 'theme' | 'cosmetic';
  nameEN: string;              // English name
  nameGA: string;              // Irish name
  cost: number;                // Price in Stars
  assetPath: string;           // Visual asset path or class target
}

export interface ShopStore {
  items: ShopItem[];
}

export interface OperatorMetrics {
  totalQuestions: number;
  totalCorrect: number;
}

export interface ProfileStatistics {
  totalQuestionsSolved: number;
  totalCorrectAnswers: number;
  overallAccuracy: number;      // Computed as totalCorrectAnswers / totalQuestionsSolved
  operatorBreakdown: {
    addition: OperatorMetrics;
    subtraction: OperatorMetrics;
    multiplication: OperatorMetrics;
    division: OperatorMetrics;
    indices: OperatorMetrics;
    bomdas: OperatorMetrics;
  };
  activityHeatmap: Record<string, number>; // Maps YYYY-MM-DD to count of questions answered
}

export interface StatisticsStore {
  profiles: Record<string, ProfileStatistics>; // Keyed by profileId
}

export interface VisualRepresentation {
  type: 'counting-beads' | 'place-value-blocks' | 'multiplication-array' | 'exponent-expansion' | 'text-clue';
  data: any; // Context details for frontend canvas/flex renders
}

export interface Hint {
  textEN: string;                 // English textual clue
  textGA: string;                 // Irish textual clue
  visualAid?: VisualRepresentation; // Optional visual mapping details
}

export interface SettingsContextType {
  settings: AppSettings;
  t: (key: string) => string;
  updateSettings: (updates: Partial<AppSettings>) => void;
  toggleLanguage: () => void;
  setAccessibilityOption: (option: keyof AppSettings['accessibility'], value: boolean) => void;
}

export interface ProfileContextType {
  profiles: Profile[];
  activeProfile: Profile | null;
  guestProfile: Profile | null;
  unlockedToast: { title: string; reward: number; icon: string } | null;
  clearUnlockedToast: () => void;
  selectProfile: (profileId: string | null) => void;
  createProfile: (nickname: string, avatar: string, theme: string) => { success: boolean; error?: string };
  deleteProfile: (profileId: string) => void;
  updateActiveProfile: (updates: Partial<Profile>) => void;
  addStars: (amount: number) => void;
  completePracticeSession: (
    mode: 'focus' | 'blitz',
    stage: Stage,
    score: number,
    durationSeconds: number,
    questions: ArithmeticQuestion[],
    starsEarned: number
  ) => void;
}

export interface GameplayContextType {
  sessionActive: boolean;
  gameMode: 'focus' | 'blitz' | null;
  activeStage: Stage | null;
  questions: Equation[];
  currentIndex: number;
  currentAttempts: number;
  userAnswers: Record<number, string>;
  score: number;
  comboCount: number;
  timerSeconds: number;
  countdownSeconds: number;
  isPaused: boolean;
  starsEarned: number;
  customConstraints: CustomModeConstraints | null;
  startSession: (mode: 'focus' | 'blitz', stage: Stage, custom?: CustomModeConstraints) => void;
  submitAnswer: (answer: string) => { isCorrect: boolean; isCompleted: boolean };
  nextQuestion: () => void;
  previousQuestion: () => void;
  pauseSession: () => void;
  resumeSession: () => void;
  terminateSession: () => void;
  completeSessionEarly: () => void;
}
