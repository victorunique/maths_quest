# Acceptance Criteria Specification - Maths Quest

This document defines the formal Acceptance Criteria (AC) and Definition of Done (DoD) for the features of **Maths Quest**. These criteria are deterministic, testable, and non-ambiguous, serving as the contract for implementation.

---

## 1. Definition of Done (DoD) Template

Every feature implemented in Maths Quest must meet the following Definition of Done criteria before being marked complete:

* **TDD Compliance**: Unit tests are written *before* production code. Code coverage for new arithmetic generator logic is 100%.
* **Build Integrity**: The application builds cleanly with no TypeScript compile-time errors or warnings.
* **Code Linting**: Pre-configured linter and formatter rules pass without errors.
* **Accessibility Check**: Interactive elements meet the $44 \times 44\text{ CSS px}$ touch target size minimum. Color contrast ratios meet WCAG 2.2 AA (4.5:1 for body text, 3.0:1 for headers).
* **Cross-Device Performance**: The feature loads and renders correctly on mobile viewport widths ($< 600\text{px}$) and iPad/tablet widths ($600\text{px} - 1024\text{px}$).
* **Documentation consistency**: Any changes to schemas or data flows are documented, and the `README.md` is updated if dependencies or setup rules change.

---

## 2. Feature Acceptance Criteria

### Feature Name: Multi-Profile Management
* **PR Mapping**: PR-1.1, PR-1.2, PR-1.3, BR-2, BR-3
* **Acceptance Conditions**:
  - **AC 1.1**: The application selector screen supports up to exactly 6 profiles. The "Add Profile" button must become disabled or hidden once 6 profiles exist.
  - **AC 1.2**: Profile nicknames must be between 1 and 12 characters. Spaces, special symbols, and duplicates of existing profiles must be rejected with an inline validation warning: `"Name must be unique and between 1 and 12 characters"`.
  - **AC 1.3**: Stars are stored as a profile-specific currency. Deleting a profile must delete its star balance and history, and stars cannot be transferred.
  - **AC 1.4**: Unlocked Shop items are registered as owned globally on the device but can be equipped actively on a per-profile basis.

---

### Feature Name: Curriculum Arithmetic Engine
* **PR Mapping**: PR-2.1, PR-2.2, PR-2.3
* **Acceptance Conditions**:
  - **AC 2.1**: Equation operands and operators generated must match the curriculum stage:
    - *Stage 1*: Operators `+`, `-`. Operands `0-10`. No carrying/borrowing.
    - *Stage 2*: Operators `+`, `-`. Operands `0-99`. Carrying/borrowing allowed.
    - *Stage 3*: Operators `+`, `-`, `×`, `÷`. Operands `0-999`. Multiplication/division match tables. Division must result in exact integers.
    - *Stage 4*: Operators `+`, `-`, `×`, `÷`, `indices`, `BOMDAS`. Operands `-999` to `9999`. Division supports decimals/remainders.
  - **AC 2.2**: Square indices are generated in the range $1^2$ to $12^2$; cube indices are in the range $1^3$ to $10^3$. Fractional or negative indices are prohibited.
  - **AC 2.3**: Order of operations (BOMDAS) equations utilize brackets. Depth is limited to a maximum of 3 operators.
  - **AC 2.4**: Division by zero must be mathematically prevented at the generator level.

---

### Feature Name: Custom Virtual Keyboard Input
* **PR Mapping**: PR-3.1, PR-3.2, PR-3.3, R-2
* **Acceptance Conditions**:
  - **AC 3.1**: Standard OS keyboards (on screen or physical bluetooth) must be intercepted and bypassed. Inputs must occur exclusively via custom numeric virtual keyboard touches.
  - **AC 3.2**: Keyboard buttons display based on the active Stage:
    - *Stage 1*: Digits `0-9` and `⌫` (Delete).
    - *Stage 2 & 3*: Digits `0-9`, `⌫`, and remainder `R`.
    - *Stage 4 / Custom (Stage 0)*: Digits `0-9`, `⌫`, `R`, negative toggle `-`, and decimal `.`.
  - **AC 3.3**: The input field restricts characters to a maximum of 6 digits. Attempting to input a 7th digit must trigger no change.
  - **AC 3.4**: An empty answer box must display a prompt placeholder `?`. Clicking `"Submit"` on an empty answer container must trigger a horizontal shake animation on the box without throwing JavaScript errors.

---

### Feature Name: Gameplay Modes (Focus & Blitz)
* **PR Mapping**: PR-4.1, PR-4.2, PR-4.3, PR-4.4
* **Acceptance Conditions**:
  - **AC 4.1**: Focus Mode sessions contain exactly 10 questions. Users can navigate forward and backward between questions using `Next` and `Prev` buttons and edit draft answers before final submittal. No timer is displayed.
  - **AC 4.2**: Blitz Mode starts with a 3-second countdown (3... 2... 1... GO) blocking inputs. It has a visible 60-second timer countdown. Correct submissions immediately load the next question with no pause.
  - **AC 4.3**: Pausing a Blitz session freezes the timer, blurs the equation from view, and disables the keyboard.
  - **AC 4.4**: The owl mascot reacts to correct answers with a celebration state and to incorrect answers with a puzzled/thinking state. High-pressure red colors are prohibited on the mascot.

---

### Feature Name: Interactive Hint Engine & Adaptive Difficulty
* **PR Mapping**: PR-5.1, PR-5.2, PR-6.1, PR-6.2, PR-6.3
* **Acceptance Conditions**:
  - **AC 5.1**: The Hint Panel must automatically slide open after exactly 2 consecutive incorrect answers for a single question in Focus Mode.
  - **AC 5.2**: Hints must not reveal the answer. They must display scaffolding: visual counting beads (Stage 1 & 2 addition/subtraction), array grids (multiplication), expanded factor representations (indices), or fact family text pointers (division).
  - **AC 5.3**: Operand complexity increases after 3 consecutive correct answers in Focus Mode, and decreases after 2 consecutive incorrect answers.

---

### Feature Name: Gamification & Star Shop
* **PR Mapping**: PR-7.1, PR-7.2, PR-7.3
* **Acceptance Conditions**:
  - **AC 7.1**: Star awards must calculate as:
    - `1` Star for a correct answer on the first attempt.
    - `0.5` Stars for correct answers on subsequent attempts.
    - Streak multipliers award extra stars on streaks of 5 (1.5x), 10 (2x), and 15 (3x) correct answers.
  - **AC 7.2**: Star Shop purchases validate balance: `currentStars >= itemPrice`. If true, stars are deducted, item is unlocked, and LocalStorage is updated. If false, the button is disabled and colored light-red.
  - **AC 7.3**: Purchases are completed entirely client-side. No network calls or monetization mechanisms are allowed.

---

### Feature Name: Wrong Question Book
* **PR Mapping**: PR-9.1, PR-9.2, PR-9.3
* **Acceptance Conditions**:
  - **AC 9.1**: Any incorrect answer in Focus or Blitz modes must write the equation, correct answer, and stage details to the `WrongQuestion` list in LocalStorage.
  - **AC 9.2**: Missed questions can be retried. An equation is removed from the book only when it is answered correctly **twice consecutively**. A single incorrect retry resets the progress counter to `0/2`.

---

### Feature Name: Gaelscoileanna Language Toggle
* **PR Mapping**: PR-10.1, PR-10.2, PR-10.3
* **Acceptance Conditions**:
  - **AC 10.1**: Toggling language between English and Gaeilge must immediately translate all buttons, labels, and menu options.
  - **AC 10.2**: Core math translation mappings:
    - *Addition* $\rightarrow$ *Suimiú*
    - *Subtraction* $\rightarrow$ *Dealú*
    - *Multiplication* $\rightarrow$ *Iolrú*
    - *Division* $\rightarrow$ *Roinnt*
    - *Submit* $\rightarrow$ *Seol*
    - *Hint* $\rightarrow$ *Leide*
  - **AC 10.3**: Complex concepts (such as BOMDAS or indices) must NOT be translated to Gaeilge.

---

### Feature Name: Backup & Restore
* **PR Mapping**: PR-11.1, PR-11.2, BR-4
* **Acceptance Conditions**:
  - **AC 11.1**: "Backup Data" compiles all `LocalStorage` profiles, history records, settings, and statistics into a formatted JSON file and triggers a browser download.
  - **AC 11.2**: "Import Backup" prompts for a file. If the file is parsed successfully and passes Zod schema validation (including containing the `maths_app_shop` registry), LocalStorage is updated and the app executes a hard reload.
  - **AC 11.3**: If backup file validation fails, the transaction is aborted, a detailed warning is displayed, and existing LocalStorage remains unchanged.
