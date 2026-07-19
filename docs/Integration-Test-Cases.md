# Integration Test Cases - Maths Quest

This document defines the integration and data boundary test cases for the internal programming interfaces, state contexts, and LocalStorage data schemas of **Maths Quest**.

---

## 1. Math Engine Module Boundaries

### API Function: `generateEquation`
* **API Specification Ref**: docs/API_Spec.md Section 1.2
* **Test Case ID**: ITC-MATH-GEN-01
* **Preconditions**: Stateless Maths Engine is loaded.
* **Input Parameters**: `stage: 1`, `activeOperators: ['addition']`
* **Verification steps**:
  1. Call `generateEquation(1, ['addition'])` 100 times in a loop.
  2. Verify that each returned object conforms to the `Equation` interface structure:
     - `id`: Unique string MD5/hash.
     - `expression`: E.g. `"5 + 3"`.
     - `latexExpression`: E.g. `"5 + 3"`.
     - `correctAnswer`: E.g. `"8"`.
     - `operands`: Array containing operands, length 2, values between 0 and 10.
     - `operator`: `'addition'`.
* **Expected Result**: 100% of generated equations are correct, operands are bounded within `0-10`, and no carry/borrow operations are required.

* **Test Case ID**: ITC-MATH-GEN-02
* **Preconditions**: Stateless Maths Engine is loaded.
* **Input Parameters**: `stage: 3`, `activeOperators: ['division']`
* **Verification steps**:
  1. Call `generateEquation(3, ['division'])` 100 times.
  2. Verify that `operands[1]` (divisor) is never `0`.
  3. Verify that the division result is a exact integer answer (no remainders or decimals).
* **Expected Result**: No division by zero is generated, and all outputs represent exact integer divisions.

* **Test Case ID**: ITC-MATH-GEN-03
* **Preconditions**: Stateless Maths Engine is loaded.
* **Input Parameters**: `stage: 0`, `customConstraints: { operators: ['addition'], minOperandValue: 100, maxOperandValue: 10, ... }` (mathematically invalid ranges).
* **Verification steps**:
  1. Call `generateEquation(0, ['addition'], invalidConstraints)`.
  2. Capture thrown exception.
* **Expected Result**: The engine throws a clear, descriptive TypeScript runtime error: `"Invalid operand ranges"`.

---

### API Function: `verifyAnswer`
* **API Specification Ref**: docs/API_Spec.md Section 1.2
* **Test Case ID**: ITC-MATH-VAL-01
* **Input Parameters**: `equation: { correctAnswer: "5 R 2" }`, `userAnswer` variations: `"5 R 2"`, `"5 r 2"`, `" 5 R 2 "`, `"5R2"`.
* **Verification steps**:
  1. Call `verifyAnswer(equation, userAnswer)` for each variation.
* **Expected Result**: Returns `true` for all variations, proving successful normalization and case-insensitive/whitespace-insensitive verification.

* **Test Case ID**: ITC-MATH-VAL-02
* **Input Parameters**: `equation: { correctAnswer: "2.5" }`, `userAnswer` variations: `"2.5"`, `"2.500"`, `"2.50001"`.
* **Verification steps**:
  1. Call `verifyAnswer(equation, userAnswer)` for each.
* **Expected Result**: Returns `true` for `"2.5"` and `"2.500"`. Returns `false` for `"2.50001"` (floating-point precision threshold bounds matched at `1e-4`).

---

## 2. Storage & Backup Boundary Boundaries

### API Functions: `loadProfiles` & `saveProfiles`
* **API Specification Ref**: docs/API_Spec.md Section 2.1, docs/Database.md Section 2.2
* **Test Case ID**: ITC-STORAGE-PROF-01
* **Preconditions**: Clear browser LocalStorage before run.
* **Verification steps**:
  1. Call `loadProfiles()`. Verify empty array.
  2. Construct a profile object mapping to the `Profile` interface:
     - `id: "uuid-v4-identifier"`
     - `nickname: "Sean"`
     - `avatar: "bear"`
     - `theme: "classic"`
     - `streak: 0`
     - `bestStreak: 0`
     - `stars: 120`
     - `unlockedAvatars: ['bear']`
     - `unlockedThemes: ['classic']`
     - `lastPracticeDate: null`
     - `createdDate: "2026-07-19T12:00:00Z"`
  3. Call `saveProfiles([profile])`.
  4. Inspect browser LocalStorage key `maths_app_profiles`.
  5. Call `loadProfiles()` and assert returned details.
* **Expected Result**: LocalStorage stores the profile as a serialized JSON string. `loadProfiles` parses the string and returns the original type-safe profile structure.

---

### API Function: `restoreBackup` (Contract Validation & Integrity)
* **API Specification Ref**: docs/API_Spec.md Section 2.1, docs/Database.md Section 3.1
* **Test Case ID**: ITC-BACKUP-VAL-01
* **Input Parameters**: Serialized JSON payload containing valid profile and settings keys, including `maths_app_shop`.
* **Verification steps**:
  1. Call `restoreBackup(validJSONString)`.
  2. Verify that it returns `{ success: true }`.
  3. Inspect `LocalStorage` keys: verify that `maths_app_profiles`, `maths_app_settings`, and `maths_app_shop` keys exist and hold updated values.
* **Expected Result**: Validation passes, returns success, and LocalStorage is overwritten with the imported backup records.

* **Test Case ID**: ITC-BACKUP-VAL-02 (Failure Handling)
* **Input Parameters**: Corrupted JSON string (missing `nickname` fields, negative streak integers, or invalid JSON syntax).
* **Verification steps**:
  1. Call `restoreBackup(corruptedJSONString)`.
  2. Verify that it returns `{ success: false, error: "Validation failed: ..." }`.
  3. Inspect LocalStorage to confirm that existing keys are completely unmodified (aborted transaction).
* **Expected Result**: Zod validation catches structural issues, aborts execution, returns false, and leaves active LocalStorage data untouched (data consistency preservation).

* **Test Case ID**: ITC-BACKUP-VAL-03 (Missing Shop Recovery)
* **Input Parameters**: A legacy JSON backup file that lacks the `"maths_app_shop"` key.
* **Verification steps**:
  1. Call `restoreBackup(legacyJSONString)`.
  2. Verify that the import does not crash.
  3. Inspect `LocalStorage` key `"maths_app_shop"` after import.
* **Expected Result**: The import utility automatically checks for the existence of `maths_app_shop`. If missing, it regenerates the default shop pricing registry in LocalStorage, preventing app crashes on shop loads.

---

## 3. Hint Engine Module Boundaries

### API Function: `getHint`
* **API Specification Ref**: docs/API_Spec.md Section 3.2
* **Test Case ID**: ITC-HINT-GEN-01
* **Input Parameters**: `equation: { operator: 'indices', expression: '5^3' }`, `wrongAttemptsCount: 2`.
* **Verification steps**:
  1. Call `getHint(equation, 2)`.
  2. Verify returned output conforms to `Hint` interface:
     - `textEN` and `textGA` are present.
     - `visualAid`: contains `type: 'exponent-expansion'` and `data: '5 x 5 x 5'`.
* **Expected Result**: Hint expansion structures are generated dynamically for exponents based on wrong attempts count.

---

## 4. State Context Integrations & Async Cycles

### Context Hook: `useGameplay()`
* **API Specification Ref**: docs/API_Spec.md Section 4.2
* **Test Case ID**: ITC-CONTEXT-GAME-01
* **Verification steps**:
  1. Mount a test component wrapped in `GameplayProvider`.
  2. Call `startSession('focus', 2)`.
  3. Verify that `sessionActive` turns `true` and `questions` array is initialized with 10 equation elements.
  4. Call `submitAnswer(correctAnswer)`. Verify `score` increments to `1` and `comboCount` is `1`.
  5. Call `submitAnswer(incorrectAnswer)`. Verify `score` stays `1`, `currentAttempts` becomes `1`, and `comboCount` resets to `0`.
* **Expected Result**: State transitions map exactly to user responses, updating score, attempts, and combo counters.

* **Test Case ID**: ITC-CONTEXT-GAME-02 (Blitz Mode Timer Loop)
* **Verification steps**:
  1. Call `startSession('blitz', 4)`.
  2. Verify `timerSeconds` starts at `60`.
  3. Wait 1000ms (simulate clock tick).
  4. Verify `timerSeconds` decrements to `59`.
  5. Call `pauseSession()`. Wait 1000ms. Verify `timerSeconds` stays at `59`.
* **Expected Result**: Timer ticks down every second while session is running and freezes when paused.

---

## 5. Shop & Purchase Boundaries

### API Function: `purchaseItem`
* **API Specification Ref**: docs/API_Spec.md Section 5.1, docs/Database.md Section 2.4
* **Test Case ID**: ITC-SHOP-PURCHASE-01
* **Preconditions**: Profile has `150` stars, `"classic_theme"` is unlocked/equipped, `"candy_theme"` is locked.
* **Verification steps**:
  1. Call `purchaseItem(profileId, "candy_theme")` (candy theme price is 250 stars).
  2. Verify returned response is `{ success: false, error: "Insufficient stars" }`.
  3. Verify profile's star balance remains `150` and `"candy_theme"` remains locked.
* **Expected Result**: Transaction is blocked, stars are not deducted, and purchase fails.

* **Test Case ID**: ITC-SHOP-PURCHASE-02
* **Preconditions**: Profile has `300` stars.
* **Verification steps**:
  1. Call `purchaseItem(profileId, "candy_theme")`.
  2. Verify returned response is `{ success: true }`.
  3. Verify profile's star balance is now `50`.
  4. Verify `"candy_theme"` is added to profile's `unlockedThemes` array.
* **Expected Result**: Transaction succeeds, stars are deducted, and ownership array is updated.
