# User Flows

This document details the primary user types, entry points, and detailed user journeys for the **Maths Quest** web application. It maps out user choices, decision trees, error recovery procedures, and application navigation structures.

---

## 1. Overview

### Product Goals
* Provide an engaging, stress-free primary school math practice platform.
* Motivate daily practice habits using client-side gamification without distraction.
* Deliver localized Irish Primary Mathematics Curriculum alignment.
* Maintain complete parent trust via local-only, ad-free operation.

### Primary User Types
1. **Infant Pupils (Ages 4–6 / Stage 1)**: Non-readers needing large, simple, visual interfaces and zero text.
2. **Junior Pupils (Ages 6–10 / Stages 2 & 3)**: Readers building conceptual understanding, needing scaffolded hints and customization incentives.
3. **Senior Pupils (Ages 10–12 / Stage 4)**: Proficient users seeking rapid calculation challenges (Blitz Mode), order of operations, and decimal math.
4. **Parents & Educators**: Supervisors managing multi-profile access, accessibility settings, and local progress backups.

### Entry Points
* **Cold Start / Application Launch**: Lands on the [Profile Selector](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#1-profile-selector-screen).
* **Guest Session**: Bypasses profile creation to practice immediately under a temporary state.

---

## 2. Navigation State Map

The global screen transitions and routing states are described below:

```mermaid
stateDiagram-v2
    [*] --> ProfileSelector : App Starts
    
    state ProfileSelector {
        [*] --> SelectProfile
        SelectProfile --> Dashboard : Select Active Profile
        SelectProfile --> ProfileCreation : Click "Add Profile"
        SelectProfile --> GuestDashboard : Click "Guest Mode"
        ProfileCreation --> SelectProfile : Profile Saved / Cancelled
    }

    state Dashboard {
        [*] --> MainHub
        MainHub --> StageSelection : Click "Start Journey"
        MainHub --> StarShop : Click "Star Shop"
        MainHub --> StatsDashboard : Click "Statistics"
        MainHub --> WrongQuestionBook : Click "Wrong Questions"
        MainHub --> SettingsScreen : Click "Settings"
        MainHub --> ProfileSelector : Click "Switch Profile"
    }

    state StageSelection {
        [*] --> ChooseStage
        ChooseStage --> ChooseMode : Stage 1-4 Selected
        ChooseStage --> CustomModeConfig : Custom Mode Selected
        CustomModeConfig --> ChooseMode : Configuration Saved
        ChooseMode --> GameplayFocus : Focus Mode Selected
        ChooseMode --> GameplayBlitz : Blitz Mode Selected
        ChooseMode --> MainHub : Click "Back"
    }

    state GameplayFocus {
        [*] --> FocusQuestion
        FocusQuestion --> FocusQuestion : Next/Prev Question
        FocusQuestion --> FocusHint : 2 consecutive errors
        FocusQuestion --> QuitModal : Click "Quit"
        FocusQuestion --> ResultScreen : 10th Question Submitted
    }

    state GameplayBlitz {
        [*] --> BlitzQuestion
        BlitzQuestion --> BlitzQuestion : Submit Answer (Auto Next)
        BlitzQuestion --> BlitzPause : Click "Pause"
        BlitzPause --> BlitzQuestion : Resume
        BlitzQuestion --> QuitModal : Click "Quit"
        BlitzQuestion --> ResultScreen : Timer Expiration (60s)
    }

    QuitModal --> MainHub : Confirm Quit
    QuitModal --> GameplayFocus : Cancel (Focus)
    QuitModal --> GameplayBlitz : Cancel (Blitz)

    ResultScreen --> MainHub : Return to Hub
    ResultScreen --> StageSelection : Replay / Change Stage

    StarShop --> MainHub : Back to Hub
    StatsDashboard --> MainHub : Back to Hub
    WrongQuestionBook --> MainHub : Back to Hub
    SettingsScreen --> MainHub : Back to Hub
```

---

## 3. User Journeys

### Journey A: Multi-Profile Creation and Onboarding
* **User Objective**: Create a personalized profile to begin tracking scores, streaking, and unlocking themes.
* **Starting Point**: [Profile Selector Screen](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#1-profile-selector-screen).
* **Trigger**: User clicks the `+` card labeled "Add Profile".
* **Navigation Sequence**:
  1. Displays the **Profile Creation Modal/Form**.
  2. Input: Type nickname (text input field).
  3. Input: Select starting avatar from the default carousel (default animals; Astronaut and Dinosaur are locked by default and must be unlocked in the Star Shop).
  4. Input: Select starting theme color (Blue, Green, Purple).
  5. Action: Click "Save Profile".
* **Validation Steps**:
  * Nickname must be between 1 and 12 characters.
  * Nickname must not duplicate an existing profile nickname on the device.
  * Maximum profiles limit must not exceed 6. If reached, the `+` button is disabled.
* **Branching Logic**:
  * *Profile Slot Available*: Adds profile metadata to local storage, saves the configuration, and returns user to the Profile Selector.
  * *Guest Mode Option*: User skips profile creation by clicking "Guest Mode". App launches with a temporary guest profile which doesn't persist data after session end.
* **Cancellation Path**: User clicks "Cancel" at any point, discarding input and returning to the Profile Selector screen.
* **Error Handling**: Form validation error messages display in red inline layout beneath the nickname field if empty or containing invalid characters.

---

### Journey B: Daily Practice in Focus Mode (Stage 2)
* **User Objective**: Complete 10 curriculum-aligned questions at a relaxed pace to practice carrying and borrowing.
* **Starting Point**: [Dashboard Screen](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#3-dashboard-screen).
* **Trigger**: Click "Start Journey" -> Select **Stage 2 (1st & 2nd Class)** -> Choose **Focus Mode**.
* **Navigation Sequence**:
  1. First math problem is displayed: e.g., $15 + 7 = \text{?}$
  2. Custom virtual keyboard slides into view.
  3. Pupil taps numbers on keyboard; values are displayed in the answer box.
  4. User presses "Submit" or "Seol" (if Irish is enabled).
* **Decision Points & Branching Logic**:
  * **Answer correctness check**:
    * *Correct on first attempt*: Star balance increments (+1 star). Mascot reacts happily. Moves to next question.
    * *Correct on second/subsequent attempt*: Star balance increments (+0.5 star). Mascot reacts encouragingly.
    * *First Incorrect Answer*: Mascot reacts with a puzzling expression. Input area resets. User is prompted to try again.
    * *Second Consecutive Incorrect Answer*: Trigger **Hint Engine**.
  * **Hint Engine Action**: Displays visual place-value blocks (tens and units) to help the child count the sum.
  * **Adaptive Difficulty Action**:
    * If pupil answers 3 consecutive questions correctly, the arithmetic engine expands the number bounds (e.g. higher tens values).
    * If pupil answers 2 consecutive questions incorrectly, the engine scales back operand complexity.
  * **Review Navigation**: Pupil clicks "Previous" / "Next" buttons to scroll between questions. They can change answers to previous questions before submitting the final question.
* **Success Outcome**: User answers all 10 questions. Screen transitions to [Result Screen](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#7-result-screen) showing final stats (e.g., 9/10, +9.5 stars).
* **Cancellation Path**: Click "Quit" in header -> triggers **Quit Confirmation Modal** -> Confirming exits to the Dashboard (unsubmitted progress and stars earned in this session are lost).
* **Error Handling**: Inputs over 6 digits are ignored. Empty inputs trigger a subtle shake animation on the answer block without error alerts.

---

### Journey C: Timed Sprint in Blitz Mode (Stage 4)
* **User Objective**: Answer as many high-difficulty arithmetic equations (decimals, BOMDAS, negative numbers) as possible within a 60-second time limit.
* **Starting Point**: [Dashboard Screen](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#3-dashboard-screen).
* **Trigger**: Click "Start Journey" -> Select **Stage 4** -> Choose **Blitz Mode**.
* **Navigation Sequence**:
  1. Screen displays a 3-second visual countdown overlay (3... 2... 1... GO!).
  2. Main session begins. A circular progress bar tracks the 60-second timer.
  3. Custom virtual keyboard shows full advanced layout (numbers, decimal point, negative sign toggle, remainder 'R').
  4. Pupil enters an answer and presses Enter/Submit.
  5. The screen immediately updates with the next question.
* **Decision Points & Branching Logic**:
  * **Combo System**:
    * Each correct answer increments the active session combo counter.
    * At 5, 10, 15 consecutive answers, screen displays combo popups (e.g., "5-In-A-Row! 1.5x Stars!").
    * A single wrong answer resets the combo multiplier to 1x.
  * **Wrong Question Book Logs**:
    * Incorrect responses instantly write the question, the pupil's wrong answer, and correct answer to the **Wrong Question Book**.
  * **Gameplay Pausing**:
    * Pupil clicks "Pause" button. Timer stops, screen content is masked with a blur, and a "Resume / Quit" overlay displays.
* **Success Outcome**: Timer reaches 0. Countdown block glows red, locks inputs, displays a "Time's Up!" toast, and transitions to [Result Screen](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#7-result-screen).
* **Cancellation Path**: Clicking "Quit" inside the pause modal discards all points/stars earned during the session and returns user to the Dashboard.

---

### Journey D: Retry Wrong Questions (Wrong Question Book)
* **User Objective**: Retry and clear previously missed questions to master specific arithmetic concepts.
* **Starting Point**: [Dashboard Screen](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#3-dashboard-screen).
* **Trigger**: Pupil clicks on the **Wrong Questions** dashboard card.
* **Navigation Sequence**:
  1. Opens the **Wrong Question Book Screen** showing total count.
  2. Options: Click "Practice All", or filter by stage/operator (e.g., "Retry Subtraction").
  3. Activates a custom Focus Mode gameplay session utilizing only the logged wrong equations.
* **Mastery Criteria & Removal Logic**:
  * Pupil is presented with the problem.
  * *First Correct Retry*: Equation stays in book but is flagged as "1/2 Cleared".
  * *Second Consecutive Correct Retry*: Equation is purged from the Wrong Question database.
  * *Incorrect Retry*: Cleared counter resets to 0/2. Equation remains in book.
* **Success Outcome**: Once all questions in the active practice set are cleared, user is shown a congratulations badge and returned to the book view.

---

### Journey E: Shopping in the Star Shop
* **User Objective**: Exchange accumulated stars for custom cosmetic themes, avatars, and frames.
* **Starting Point**: [Dashboard Screen](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#3-dashboard-screen).
* **Trigger**: Click on **Star Shop** tab.
* **Navigation Sequence**:
  1. Displays the **Star Shop Screen** listing current star balance.
  2. User browses tabs: "Avatars" (100 stars), "Themes" (250 stars), "Cosmetics" (50 stars).
  3. User selects a locked item card (e.g., "Forest Theme").
  4. Shop displays detail modal containing price, description, and "Unlock" CTA.
* **Decision Points**:
  * *Sufficient Stars*: Click "Unlock" -> Stars deducted -> Success animation -> Card changes to "Equip" -> User clicks "Equip" -> CSS variables dynamically change colors -> Modal closes.
  * *Inadequate Stars*: The "Unlock" button is styled in a disabled state, displaying "Need X More Stars".
* **Success Outcome**: User successfully unlocks and activates a new UI skin or profile picture.
* **Cancellation Path**: Clicking "Back" or tapping outside the detail modal closes it with no changes.

---

### Journey F: Backup and Restore Progress
* **User Objective**: Parent exports progress data to prevent data loss or imports data to sync another tablet.
* **Starting Point**: [Dashboard Screen](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#3-dashboard-screen).
* **Trigger**: Click "Settings" -> Locate **Backup & Restore** section.
* **Export Sub-Journey**:
  1. Parent clicks "Backup Data".
  2. Client app reads all JSON keys from `LocalStorage`.
  3. Client generates a JSON file blob: `maths_quest_backup_[YYYY-MM-DD].json`.
  4. Trigger browser download dialog.
* **Import Sub-Journey**:
  1. Parent clicks "Import Backup" button.
  2. System triggers system file-picker.
  3. Parent selects the exported `.json` file.
  4. System executes **schema validation** (checks version, profile array structures, and checksums).
  5. *Validation Success*: Application displays confirmation dialog: "Warning: This will overwrite current profiles. Proceed?".
  6. *Parent Confirms*: LocalStorage is updated. App executes hard reload and launches at Profile Selector.
* **Recovery / Failure Flows**:
  * If file is corrupt or lacks required keys, system throws a toast error: "Invalid backup file structure" and aborts the import without modifying existing data.
