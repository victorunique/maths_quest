# Functional Test Cases - Maths Quest

This document contains step-by-step functional test cases for the user-facing interfaces and business rules of **Maths Quest**.

---

## 1. Multi-Profile Management

### Feature Name: Profile Selector & Onboarding
* **PR Mapping**: PR-1.1, PR-1.2, PR-1.3, BR-2, BR-3
* **Test Case ID**: FTC-PROFILE-01
* **Priority**: High
* **Preconditions**: First-time application launch, no profiles exist in LocalStorage.
* **Steps**:
  1. Load the application.
  2. Observe the Profile Selector screen.
  3. Verify that the "+" card (Add Profile) and the "Guest Mode" button are visible.
  4. Verify that no populated profile cards are displayed.
* **Expected Result**: The screen shows only the "Add Profile" card and the "Guest Mode" button. No profiles exist.

* **Test Case ID**: FTC-PROFILE-02
* **Priority**: Critical
* **Preconditions**: Less than 6 profiles exist.
* **Steps**:
  1. On the Profile Selector, click the "+" card.
  2. In the Profile Creation Modal, enter a nickname `"Sean"`.
  3. Select the default animal avatar (e.g. `"Bear"`). Note: Astronaut and Dinosaur avatars are greyed out/locked.
  4. Select color theme `"Blue"`.
  5. Click `"Save Profile"`.
* **Expected Result**: Modal closes. A profile card for `"Sean"` appears in the selector showing: nickname `"Sean"`, active streak `0`, stars `0`, and the Bear avatar.

* **Test Case ID**: FTC-PROFILE-03
* **Priority**: High
* **Preconditions**: Profile `"Sean"` exists.
* **Steps**:
  1. On the Profile Selector, click the "+" card.
  2. In the nickname field, enter `"Sean"`.
  3. Attempt to save.
* **Expected Result**: Validation error displays: `"Nickname already exists"`. Save button remains inactive or blocked, and the modal prevents saving.

* **Test Case ID**: FTC-PROFILE-04
* **Priority**: High
* **Preconditions**: Nickname input field is active.
* **Steps**:
  1. Type a nickname of 13 characters: `"SuperSean1234"`.
  2. Observe the input field.
* **Expected Result**: Input blocks character entry at exactly 12 characters. The field displays `"SuperSean123"`.

* **Test Case ID**: FTC-PROFILE-05
* **Priority**: High
* **Preconditions**: Exactly 6 profiles exist in the system.
* **Steps**:
  1. Load the Profile Selector screen.
  2. Observe the profile grid.
* **Expected Result**: The "+" (Add Profile) card is hidden or styled as disabled to prevent creating a 7th profile.

* **Test Case ID**: FTC-PROFILE-06
* **Priority**: Medium
* **Preconditions**: Profile selector is loaded.
* **Steps**:
  1. Click `"Guest Mode"`.
  2. Verify that the application navigates directly to the Stage Selection screen.
  3. Solve one equation, verify that stars are awarded in the session, and complete the session.
  4. Return to the Profile Selector and verify that no guest profile or session history is permanently saved.
* **Expected Result**: Guest mode operates with an ephemeral session state and does not save any persistent profiles or statistics.

---

## 2. Curriculum Arithmetic Engine & Custom Keyboard

### Feature Name: Arithmetic Stage Generations
* **PR Mapping**: PR-2.1, PR-2.2, PR-2.3
* **Test Case ID**: FTC-MATH-01
* **Priority**: Critical
* **Preconditions**: Active profile is set to Stage 1.
* **Steps**:
  1. Start a Focus Mode session.
  2. Examine the generated equations.
* **Expected Result**: All equations are addition or subtraction, operands are in the range `0-10`, and there is no carrying/borrowing required (e.g. `7 - 2 = ?` or `3 + 4 = ?`).

* **Test Case ID**: FTC-MATH-02
* **Priority**: Critical
* **Preconditions**: Active profile is set to Stage 2.
* **Steps**:
  1. Start a Focus Mode session.
  2. Observe generated equations.
* **Expected Result**: Operands are in the range `0-99`. Addition/subtraction operations can require carrying or borrowing (e.g. `45 + 18 = ?` or `32 - 17 = ?`).

* **Test Case ID**: FTC-MATH-03
* **Priority**: Critical
* **Preconditions**: Active profile is set to Stage 3.
* **Steps**:
  1. Start a Focus Mode session.
  2. Observe division equations.
* **Expected Result**: Division operations must result in exact integer answers with no remainders (e.g. `12 ÷ 4 = 3`). No decimals or remainder modifiers are expected.

* **Test Case ID**: FTC-MATH-04
* **Priority**: Critical
* **Preconditions**: Active profile is set to Stage 4.
* **Steps**:
  1. Start a Focus Mode session.
  2. Observe indices equations.
* **Expected Result**: Square indices span from $1^2$ to $12^2$ ($1$ to $144$), and cube indices span from $1^3$ to $10^3$ ($1$ to $1000$). No negative or fractional indices are generated.

* **Test Case ID**: FTC-MATH-05
* **Priority**: High
* **Preconditions**: Active profile is set to Stage 4.
* **Steps**:
  1. Start a Focus Mode session.
  2. Observe BOMDAS composite equations.
* **Expected Result**: Equations utilize brackets, addition, subtraction, multiplication, and division, matching order of operations. Operator depth is limited to a maximum of 3 operators.

### Feature Name: Custom Virtual Keyboard Input
* **PR Mapping**: PR-3.1, PR-3.2, PR-3.3, R-2
* **Test Case ID**: FTC-KEYBOARD-01
* **Priority**: High
* **Preconditions**: Active Stage 1 session is loaded.
* **Steps**:
  1. Observe the custom numeric virtual keyboard layout.
  2. Attempt to tap on the equation container to trigger the device's default keyboard.
* **Expected Result**: Only digits `0-9` and backspace `⌫` are visible. Tapping on input containers does NOT trigger the OS system virtual keyboard, preventing keyboard pop-ups and auto-zooms.

* **Test Case ID**: FTC-KEYBOARD-02
* **Priority**: High
* **Preconditions**: Active Stage 2 or Stage 3 session is loaded.
* **Steps**:
  1. Observe the virtual keyboard layout.
* **Expected Result**: The keyboard displays digits `0-9`, backspace `⌫`, and the remainder key `R`.

* **Test Case ID**: FTC-KEYBOARD-03
* **Priority**: High
* **Preconditions**: Active Stage 4 session is loaded.
* **Steps**:
  1. Observe the virtual keyboard layout.
* **Expected Result**: The keyboard displays digits `0-9`, backspace `⌫`, remainder `R`, negative sign toggle `-`, and decimal point `.`.

* **Test Case ID**: FTC-KEYBOARD-04
* **Priority**: Medium
* **Preconditions**: Input container is empty.
* **Steps**:
  1. Tap digit `5`.
  2. Tap `Delete` (`⌫`).
  3. Verify empty input shows placeholder `?`.
  4. Tap digits `1`, `2`, `3`, `4`, `5`, `6`, `7`.
* **Expected Result**: Input field is bounded to a maximum of 6 characters; the 7th character `7` is ignored.

---

## 3. Gameplay Modes & Hint Engine

### Feature Name: Focus Mode Gameplay
* **PR Mapping**: PR-4.1, PR-4.3, PR-4.4
* **Test Case ID**: FTC-FOCUS-01
* **Priority**: High
* **Preconditions**: Focus Mode selected.
* **Steps**:
  1. Begin the session.
  2. Verify that there is no active timer countdown on the screen.
  3. Input draft answers for Question 1 and Question 2.
  4. Use the navigation buttons (Next/Prev) to scroll back and forth between questions.
  5. Edit the answer for Question 1 before submitting the final question.
* **Expected Result**: User can navigate forward/backward, edit draft answers, and take infinite time to answer.

* **Test Case ID**: FTC-FOCUS-02
* **Priority**: Medium
* **Preconditions**: Focus Mode is active.
* **Steps**:
  1. Click the "Quit" button in the header.
  2. Observe the Quit Confirmation Modal.
  3. Click "Cancel". Verify session remains active.
  4. Click "Quit" again, and click "Confirm".
* **Expected Result**: Confirming exits to the Dashboard. Unsaved session progress and stars earned in this session are lost.

### Feature Name: Blitz Mode Gameplay
* **PR Mapping**: PR-4.2, PR-4.3
* **Test Case ID**: FTC-BLITZ-01
* **Priority**: High
* **Preconditions**: Blitz Mode selected.
* **Steps**:
  1. Start the session.
  2. Observe the initial countdown overlay.
  3. Verify that the 60-second timer begins ticking.
  4. Submit a correct answer.
* **Expected Result**: Timer ticks down. Tapping submit immediately advances to the next question.

* **Test Case ID**: FTC-BLITZ-02
* **Priority**: High
* **Preconditions**: Blitz Mode session is running.
* **Steps**:
  1. Click "Pause" button.
  2. Verify that the timer freezes and the gameplay content is masked/blurred.
  3. Click "Resume".
* **Expected Result**: Timer resumes ticking and screen unblurs.

### Feature Name: Interactive Hint Engine & Adaptive Difficulty
* **PR Mapping**: PR-5.1, PR-5.2, PR-6.1, PR-6.2, PR-6.3
* **Test Case ID**: FTC-HINT-01
* **Priority**: Critical
* **Preconditions**: Focus Mode session is running.
* **Steps**:
  1. Submit a wrong answer. (1st wrong attempt)
  2. Observe the mascot reaction (Owl 🦉 looks puzzled, no red colors used).
  3. Submit another wrong answer. (2nd wrong attempt)
  4. Observe the screen.
* **Expected Result**: After the 2nd consecutive wrong attempt, the Hint Panel automatically slides into view, showing a visual aid (e.g. place-value blocks) corresponding to the equation.

* **Test Case ID**: FTC-HINT-02
* **Priority**: Medium
* **Preconditions**: Focus Mode session is running.
* **Steps**:
  1. Answer 3 questions correctly in a row.
  2. Observe the operand ranges in the next generated equation.
  3. Answer 2 questions incorrectly in a row.
  4. Observe the operand ranges in the subsequent equation.
* **Expected Result**: Operand complexity increments after 3 consecutive correct answers and decreases after 2 consecutive incorrect answers.

---

## 4. Star Shop & Cosmetics

### Feature Name: Virtual Economy Transactions
* **PR Mapping**: PR-7.1, PR-7.2, PR-7.3, BR-2, BR-3
* **Test Case ID**: FTC-SHOP-01
* **Priority**: Critical
* **Preconditions**: Active profile has `50` stars.
* **Steps**:
  1. Open the Star Shop.
  2. Browse to the Avatars tab.
  3. Attempt to unlock the Astronaut avatar (priced at 100 stars).
* **Expected Result**: The "Unlock" button is disabled and colored light-red. Tapping does nothing.

* **Test Case ID**: FTC-SHOP-02
* **Priority**: Critical
* **Preconditions**: Active profile has `150` stars. Astronaut avatar is locked.
* **Steps**:
  1. Open the Star Shop.
  2. Tap the Astronaut avatar card.
  3. Click "Unlock".
  4. Verify that star balance drops to `50` stars.
  5. Verify the card state changes to "Equip".
  6. Tap "Equip" and verify it changes to "Active".
* **Expected Result**: Avatar is successfully unlocked and equipped. Stars are deducted correctly.

* **Test Case ID**: FTC-SHOP-03
* **Priority**: High
* **Preconditions**: Active profile has equipped the "Forest Theme" (purchased for 250 stars).
* **Steps**:
  1. Observe the application background and card colors.
* **Expected Result**: CSS variables map to the Forest theme palette (`--bg-app: #EDF2EE`, green accent colors). The theme renders in real-time.

---

## 5. Wrong Question Book

### Feature Name: Log & Retry Mistakes
* **PR Mapping**: PR-9.1, PR-9.2, PR-9.3
* **Test Case ID**: FTC-WRONGBOOK-01
* **Priority**: High
* **Preconditions**: Profile has no logged wrong questions.
* **Steps**:
  1. Complete a Focus Mode session with 8/10 correct.
  2. Navigate to the Dashboard.
  3. Click the "Wrong Questions" card.
* **Expected Result**: The card displays a red badge with the number `2`. Tapping the card opens the Wrong Question Book displaying the 2 incorrect equations.

* **Test Case ID**: FTC-WRONGBOOK-02
* **Priority**: High
* **Preconditions**: Wrong Question Book has 1 equation logged: `"6 x 7"`.
* **Steps**:
  1. Start retrying the wrong question.
  2. Answer correctly. (1st correct attempt)
  3. Verify equation state is "1/2 Cleared". It remains in the book.
  4. Answer correctly again. (2nd consecutive correct attempt)
* **Expected Result**: The equation is purged from the database and the book is updated.

* **Test Case ID**: FTC-WRONGBOOK-03
* **Priority**: High
* **Preconditions**: Wrong Question Book has 1 equation logged, state is "1/2 Cleared".
* **Steps**:
  1. Practice the equation.
  2. Enter an incorrect answer.
* **Expected Result**: Cleared state resets back to "0/2 Cleared". The equation remains in the book.

---

## 6. Accessibility & Language Toggles

### Feature Name: Gaelscoileanna Translation
* **PR Mapping**: PR-10.1, PR-10.2, PR-10.3
* **Test Case ID**: FTC-LANG-01
* **Priority**: High
* **Preconditions**: Dashboard is loaded in English.
* **Steps**:
  1. Click Settings.
  2. Tap the Language Toggle to switch to Irish Gaeilge (`"ga"`).
  3. Return to the Dashboard and verify menu text translations.
  4. Start a gameplay session and check buttons.
* **Expected Result**: UI labels are translated (e.g. "Addition" $\rightarrow$ "Suimiú", "Submit" $\rightarrow$ "Seol", "Hint" $\rightarrow$ "Leide"). Complex mathematical concepts like "BOMDAS" or "indices" remain untranslated.

### Feature Name: Accessibility Styling
* **PR Mapping**: NFR-3
* **Test Case ID**: FTC-ACCESS-01
* **Priority**: High
* **Preconditions**: Settings screen is active.
* **Steps**:
  1. Toggle "Dyslexia Font" to active. Verify typography.
  2. Toggle "Cream Background" to active. Verify colors.
  3. Toggle "High Contrast" to active. Verify contrast outlines.
* **Expected Result**:
  - Dyslexia font switches the body font family to Verdana or OpenDyslexic.
  - Cream background overrides the application background color to `#F4F1EA`.
  - High contrast adds high-visibility borders and thick blue outlines on active buttons.
