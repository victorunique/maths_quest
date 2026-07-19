# Maths Quest - Internal API & Module Specification

Since **Maths Quest** operates entirely client-side, this document outlines the internal programming interfaces (TypeScript APIs) and contracts governing communication between key modules.

---

## 1. Math Engine API (`src/math/engine/`)

The Math Engine is a stateless, pure module responsible for generating dynamically balanced, curriculum-aligned equations and verifying user answers.

### 1.1. Core Types

```typescript
export type Stage = 1 | 2 | 3 | 4 | 0; // 0 represents Custom Stage

export type Operator = 'addition' | 'subtraction' | 'multiplication' | 'division' | 'indices' | 'bomdas';

export interface Equation {
  id: string;              // MD5 hash or unique string representation of expression
  expression: string;      // Human-readable expression (e.g. "3 x 4", "5^2", "18 R 5")
  latexExpression: string; // LaTeX formatted representation for visual rendering
  correctAnswer: string;   // Normalized string representation of answer (e.g., "12", "3 R 3", "2.5")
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
}
```

### 1.2. API Functions

#### `generateEquation`
Generates a random arithmetic equation based on curriculum stages or custom configurations.

* **Signature**:
  ```typescript
  export function generateEquation(
    stage: Stage,
    activeOperators?: Operator[],
    customConstraints?: CustomModeConstraints
  ): Equation;
  ```
* **Behavior**:
  - Validates operand ranges according to PMC curriculum constraints (e.g., Stage 1: numbers 0-10, no carrying; Stage 4: -999 to 9999).
  - Prevents division by zero.
  - Formats exponents (e.g., square indices $1^2$ to $12^2$, cube indices $1^3$ to $10^3$).
  - Throws an error if configuration bounds are mathematically invalid.

#### `verifyAnswer`
Compares the user's submitted string answer with the calculated correct answer.

* **Signature**:
  ```typescript
  export function verifyAnswer(equation: Equation, userAnswer: string): boolean;
  ```
* **Behavior**:
  - Performs whitespace trim and normalization (e.g., matching lowercase "r" and uppercase "R" for remainders: "5 r 2" vs "5 R 2").
  - Matches decimal floating values with a precision threshold of `1e-4` to avoid floating-point representation bugs.

---

## 2. Storage & Backup API (`src/storage/`)

Responsible for loading and saving state to `LocalStorage`, executing Zod schema validations, and exporting/importing system backups.

### 2.1. API Functions

#### `loadProfiles` / `saveProfiles`
Loads or overwrites the profile list.
```typescript
export function loadProfiles(): Profile[];
export function saveProfiles(profiles: Profile[]): void;
```

#### `loadHistory` / `saveHistory`
Loads and saves the history collection and Wrong Question Book for a specific profile.
```typescript
export function loadHistory(profileId: string): ProfileHistoryStore;
export function saveHistory(profileId: string, history: ProfileHistoryStore): void;
```

#### `backupData`
Aggregates all application local storage data into a unified, stringified JSON payload.
* **Signature**: `export function backupData(): string;`
* **Returns**: A serialized JSON backup file content.

#### `restoreBackup`
Validates and imports a JSON backup string, replacing all current local data.
* **Signature**:
  ```typescript
  export function restoreBackup(jsonString: string): { success: boolean; error?: string };
  ```
* **Behavior**:
  - Parses JSON.
  - Performs structural validation checks using Zod schemas for all sub-keys.
  - Returns `{ success: true }` if validation passes and data is successfully written.
  - Returns `{ success: false, error: "Reason for failure" }` on validation error.

---

## 3. Hint Engine API (`src/math/hints/`)

Calculates educational scaffolding structures for hints without displaying direct answers.

### 3.1. Core Types

```typescript
export interface VisualRepresentation {
  type: 'counting-beads' | 'place-value-blocks' | 'multiplication-array' | 'exponent-expansion' | 'text-clue';
  data: any; // Context details for frontend canvas/flex renders
}

export interface Hint {
  textEN: string;                 // English textual clue
  textGA: string;                 // Irish textual clue
  visualAid?: VisualRepresentation; // Optional visual mapping details
}
```

### 3.2. API Functions

#### `getHint`
Provides hints according to the stage, operator, and equation.
* **Signature**:
  ```typescript
  export function getHint(equation: Equation, wrongAttemptsCount: number): Hint;
  ```
* **Behavior**:
  - Stage 1 / Stage 2 Addition: Returns visual counting beads representations.
  - Division: Suggests multiplication tables.
  - Exponents: Expands the exponent (e.g. $5^3 \rightarrow 5 \times 5 \times 5$).
  - Increments visual complexity on higher consecutive incorrect attempts (attempts $\ge 2$).

---

## 4. State Context APIs (`src/context/`)

Application state is managed globally using React Contexts. Components access state via custom hooks.

### 4.1. `ProfileContext` (`useProfile()`)

Manages profiles, daily streaks, stars, and avatar selection.

```typescript
export interface ProfileContextType {
  profiles: Profile[];
  activeProfile: Profile | null;
  guestProfile: Profile | null;
  selectProfile: (profileId: string | null) => void;
  createProfile: (nickname: string, avatar: string, theme: string) => void;
  deleteProfile: (profileId: string) => void;
  updateActiveProfile: (updates: Partial<Profile>) => void;
  addStars: (amount: number) => void;
  completePracticeSession: (mode: 'focus' | 'blitz', stage: Stage, score: number, duration: number, questions: ArithmeticQuestion[]) => void;
}
```

### 4.2. `GameplayContext` (`useGameplay()`)

Orchestrates the active session questions, responses, wrong attempts, hints, combo scores, and timers.

```typescript
export interface GameplayContextType {
  sessionActive: boolean;
  gameMode: 'focus' | 'blitz' | null;
  activeStage: Stage | null;
  questions: Equation[];
  currentIndex: number;
  currentAttempts: number;       // Tracks attempts for the current question
  userAnswers: Record<number, string>; // Maps index to user's answer
  score: number;                 // Count of correct answers
  comboCount: number;            // Current streak of correct answers
  timerSeconds: number;          // Active countdown in Blitz Mode
  startSession: (mode: 'focus' | 'blitz', stage: Stage, customConstraints?: CustomModeConstraints) => void;
  submitAnswer: (answer: string) => { isCorrect: boolean; isCompleted: boolean };
  nextQuestion: () => void;
  previousQuestion: () => void;  // Enabled in Focus Mode only
  pauseSession: () => void;
  resumeSession: () => void;
  terminateSession: () => void;
}
```

### 4.3. `SettingsContext` (`useSettings()`)

Manages language translations and layout accessibility variables.

```typescript
export interface SettingsContextType {
  settings: AppSettings;
  t: (key: string) => string;     // Localization translation lookup
  updateSettings: (updates: Partial<AppSettings>) => void;
  toggleLanguage: () => void;
  setAccessibilityOption: (option: keyof AppSettings['accessibility'], value: boolean) => void;
}
```

---

## 5. Shop & Inventory API (`src/shop/`)

Implements client-side transaction logic for unlocks.

### 5.1. API Functions

#### `purchaseItem`
Performs validation checks to process cosmetic purchases.
* **Signature**:
  ```typescript
  export function purchaseItem(profileId: string, itemId: string): { success: boolean; error?: string };
  ```
* **Behavior**:
  - Loads shop item and retrieves profile state.
  - Verifies if item is already unlocked.
  - Verifies if profile has sufficient star balance.
  - Deducts stars, appends item key to the profile's unlocked assets list, and updates local storage.
  - Returns success status.
