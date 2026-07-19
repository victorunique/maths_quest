# Maths Quest - Database Specification (LocalStorage)

This document describes the data persistence design for **Maths Quest**. As a serverless, client-side application, all persistence utilizes the browser's `LocalStorage` API.

---

## 1. Key Constraints & Storage Architecture

The application is restricted to a set of predefined key-value pairs in `LocalStorage`. All data is stored in JSON serialized format.

### Storage Keys

| LocalStorage Key | Data Type | Description |
| :--- | :--- | :--- |
| `maths_app_profiles` | `string` (JSON Array) | The list of user profiles (max 6) and their core game states. |
| `maths_app_history_<profileId>` | `string` (JSON Object) | Profile-specific historical session data and the Wrong Question Book. |
| `maths_app_settings` | `string` (JSON Object) | Global application accessibility and language configuration. |
| `maths_app_shop` | `string` (JSON Object) | Global registry of shop items and their default pricing. |
| `maths_app_statistics` | `string` (JSON Object) | Aggregate metrics for all profiles to support the stats dashboard. |

---

## 2. JSON Schemas & TypeScript Definitions

To ensure type-safety, robustness, and safe imports, the following data schemas are defined. These schemas correspond directly to the validation rules executed upon backup restoration.

### 2.1. Global Settings Schema (`maths_app_settings`)

Represents the user's localized preferences and accessibility options.

```typescript
export interface AppSettings {
  language: 'en' | 'ga'; // English or Irish (Gaeilge)
  accessibility: {
    largeText: boolean;        // Enlarged text sizes
    highContrast: boolean;     // High contrast theme override
    dyslexiaFont: boolean;     // Dyslexia-friendly font face (Verdana or OpenDyslexic)
    reducedMotion: boolean;    // Disable transitional page/modal animations
    creamBackground: boolean;  // Pastel cream background (#F4F1EA) to reduce eye strain
  };
}
```

### 2.2. Profiles Schema (`maths_app_profiles`)

An array of up to 6 profile objects. Guest profile stats are ephemeral and not saved permanently, or can be tracked under a reserved `'guest'` profile ID which is reset on session end.

```typescript
export interface ProfileAchievement {
  achievementId: string;       // Matches Achievement ID from PRD §11.12 (e.g. 'first_steps')
  unlockedDate: string | null; // ISO 8601 Timestamp when unlocked, null if locked
}

export interface Profile {
  id: string;                  // Unique UUID v4
  nickname: string;            // Display name (max 12 characters)
  avatar: string;              // Key of selected avatar asset (e.g. 'astronaut')
  theme: string;               // Key of active CSS variable theme (e.g. 'space')
  streak: number;              // Current daily practice streak count
  bestStreak: number;          // All-time highest streak count
  stars: number;               // Profile-specific virtual currency balance
  totalStarsEarned: number;    // Lifetime total stars earned (never decremented by purchases)
  unlockedAvatars: string[];   // Array of unlocked avatar identifiers
  unlockedThemes: string[];    // Array of unlocked theme identifiers
  achievements: ProfileAchievement[]; // Achievement unlock status
  lastPracticeDate: string | null; // ISO Date string (YYYY-MM-DD) of the last completed session
  createdDate: string;         // ISO 8601 Timestamp of profile creation
}
```

### 2.3. Profile History & Wrong Question Book (`maths_app_history_<profileId>`)

To prevent performance degradation and browser storage eviction, a sliding window of the last 30 sessions is retained. The Wrong Question Book is embedded here.

```typescript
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
  stage: 1 | 2 | 3 | 4 | 0;    // Selected PMC difficulty stage (0 represents Custom Mode)
  timestamp: string;           // ISO 8601 Timestamp of session completion
  durationSeconds: number;     // Total active time spent on the session
  score: number;               // Number of correct answers
  totalQuestions: number;      // Total questions answered (always 10 for focus mode)
  starsEarned: number;         // Stars awarded for this session
  questions: ArithmeticQuestion[]; // Detail of questions asked in this session
}

export interface WrongQuestion {
  questionId: string;          // MD5 or unique hash of the equation string
  questionText: string;        // Formatted equation (e.g., "15 R 4")
  correctAnswer: string;       // Target correct answer
  stage: 1 | 2 | 3 | 4 | 0;    // Stage the question was generated for (0 represents Custom Mode)
  operator: 'addition' | 'subtraction' | 'multiplication' | 'division' | 'indices' | 'bomdas';
  incorrectAttemptsCount: number; // Number of times failed in game modes
  correctRetryCount: number;   // Number of consecutive correct retries (max 2 to remove)
  dateAdded: string;           // ISO 8601 Timestamp when first logged
}

export interface ProfileHistoryStore {
  sessions: SessionHistoryEntry[]; // Retains a maximum of 30 entries
  wrongQuestions: WrongQuestion[]; // Wrong Question Book
}
```

### 2.4. Global Shop Schema (`maths_app_shop`)

Defines cosmetic items and pricing.

```typescript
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
```

### 2.5. Aggregate Statistics Schema (`maths_app_statistics`)

Stores rolled-up metrics for all profiles to support dashboards without parsing entire history blocks.

```typescript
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
```

---

## 3. Data Integrity & Migration Strategy

### 3.1. Schema Validation on Import

When a backup JSON file is imported, it must pass a strict structural validation gate before being written to the browser's `LocalStorage`. 

1. **JSON Parsing**: Ensure the file contains valid JSON.
2. **Schema Verification**: Validate using **Zod** schema assertions. The import file must have the following root structure:
   ```json
   {
     "maths_app_profiles": [ ... ],
     "maths_app_history_<profileId_1>": { ... },
     "maths_app_history_<profileId_2>": { ... },
     "maths_app_settings": { ... },
     "maths_app_shop": { ... },
     "maths_app_statistics": { ... }
   }
   ```
3. **Internal Reference Integrity**: 
   - Verify that all `maths_app_history_<profileId>` keys correspond to an existing profile record in `maths_app_profiles`.
   - Verify that the profile IDs in `maths_app_statistics` map to valid profile records.
4. **Fallback Handling**: If validation fails, the transaction is aborted, a detailed diagnostic error is displayed to the user (e.g. "Invalid Backup File: Incorrect profiles schema"), and the current local storage remains unmodified.

### 3.2. Pruning & History Aggregation Algorithm

To avoid exceeding browser-allotted quotas and prevent execution slowing down over time:

1. **Incremental Updates**: Every time a session is completed:
   - The question metrics are instantly aggregated into the profile's stats within `maths_app_statistics`.
   - The question activity count is added to the profile's `activityHeatmap` map.
2. **Historical Shift**:
   - The detailed `SessionHistoryEntry` is prepended to the `sessions` array in `maths_app_history_<profileId>`.
   - If the `sessions` array size exceeds **30**, the oldest entry (last element) is popped.
   - Since the statistics for the popped session were already aggregated at session completion time, no historical data is lost; only the detailed question-by-question layout for that old session is discarded.

### 3.3. Streak Validation Logic (Business Rule BR-1)

Streak updates occur upon completing a full 10-question practice set (Focus Mode) or completing at least one question in Blitz Mode.

- **Check**: Compare the current calendar date (`YYYY-MM-DD` in the user's system timezone) with the profile's `lastPracticeDate`.
  - If `lastPracticeDate` is **today**, the streak is maintained but not incremented.
  - If `lastPracticeDate` is **yesterday**, the streak is incremented by 1. If the new streak exceeds `bestStreak`, update `bestStreak`.
  - If `lastPracticeDate` is **older than yesterday**, the streak resets to 1.
  - Update `lastPracticeDate` to **today**.
