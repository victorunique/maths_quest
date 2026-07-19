# Screen Specifications

This document outlines the layout, component states, input validation, navigation rules, and state behaviors for all screens in the **Maths Quest** application.

---

## 1. Profile Selector Screen

### Overview
* **Screen Name**: Profile Selector
* **Purpose**: Establish user identity on startup and manage profile switching.
* **User Goals**: Select an existing child profile, enter guest mode, or navigate to profile creation.

### Layout
* **Sections**: Header (Static Logo), Multi-Profile Grid, Actions Row (Add Profile, Guest Mode).
* **Hierarchy**: Logo Centered -> Profile Grid (Up to 6 profiles) -> Action Buttons (Equal prominence at bottom).
* **Responsive Behaviour**:
  * *Mobile*: 1-column list of profiles.
  * *Tablet*: $2 \times 3$ grid of profiles.
  * *Desktop*: $3 \times 2$ grid of profiles centered on screen.

### Components
* **Profile Card**:
  * *Purpose*: Represents a saved student profile.
  * *Behaviour*: Displays avatar icon, nickname, active streak, and star count. Clicking initiates navigation.
  * *Interactions*: Tap navigates to Dashboard. Hover triggers scale effect ($+5\%$).
  * *States*: Populated (shows name, avatar, details), Locked/Empty (dashed border placeholder with "+" icon).
  * *Visibility Rules*: Dash placeholder only visible if profiles count $< 6$.
* **Guest Mode Button**:
  * *Purpose*: Launches session without saving records.
  * *Behaviour*: Loads template state.
  * *Interactions*: Navigates to Stage Selection directly.

### Validation
* None.

### States
* **Empty**: App launched for the first time. Grid displays only the "Create Profile" button and "Guest Mode".
* **Populated**: Displays existing profiles ($1 \text{ to } 6$).
* **Offline**: Fully functional.

### Navigation
* **Previous Screen**: None.
* **Next Screens**:
  * [Dashboard](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#3-dashboard-screen) (when profile selected).
  * [Profile Creation](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#2-profile-creationedit-screen) (when Add Profile selected).
* **Exit Actions**: Choose profile or launch Guest.

---

## 2. Profile Creation/Edit Screen

### Overview
* **Screen Name**: Profile Creation/Edit Modal
* **Purpose**: Configure a profile's name, avatar, and starting color scheme.
* **User Goals**: Create a new profile or modify an existing profile's visual presentation.

### Layout
* **Sections**: Title Header, Nickname Form, Avatar Selector Carousel, Theme Color Swatches, Action Footer.
* **Hierarchy**: Modal Title -> Nickname Input -> Avatar Selection Grid -> Color Selector -> Action Buttons (Save/Delete/Cancel).
* **Responsive Behaviour**: Responsive modal sizing. Shrinks to fit mobile viewports, requiring vertical scrolling if height $< 480\text{px}$.

### Components
* **Nickname Input Field**:
  * *Purpose*: Text input for user name.
  * *Behaviour*: Standard alphanumeric entry. Autofocus enabled.
  * *States*: Active, Focus (blue ring), Validation Error (red border).
* **Avatar Swatches**:
  * *Purpose*: Grid of starting avatars.
  * *Behaviour*: Click selects avatar. Unselected avatars have $50\%$ opacity.
* **Color Themes Swatches**:
  * *Purpose*: Select profile color brand.
  * *Behaviour*: Click applies accent highlight.
* **Delete Profile Button**:
  * *Purpose*: Erase profile.
  * *Visibility Rules*: Only visible in "Edit Profile" mode, hidden during "New Profile" creation.

### Validation
* **Nickname**:
  * *Required*: True.
  * *Length*: Min 1, Max 12 characters.
  * *Unique Constraint*: Cannot match existing local profile names.

### States
* **Validation Error**: Displays error text "Nickname already exists" or "Name cannot be empty".
* **Save/Loading**: Buttons disabled briefly while profile writes to LocalStorage.

### Navigation
* **Previous Screens**: Profile Selector or Settings.
* **Next Screens**: Profile Selector (on save/cancel) or Dashboard.

---

## 3. Dashboard Screen

### Overview
* **Screen Name**: Dashboard (Main Hub)
* **Purpose**: Primary dashboard displaying user stats and directing pupils to practice modes or the shop.
* **User Goals**: Track streak, check star balance, view accomplishments, and select next activities.

### Layout
* **Sections**: Header (Switch Profile, Star Counter, Streak Counter), Progress Section (heatmap, stats highlights), Quick-Link Grid.
* **Hierarchy**: Profile Header -> Streak & Stars Info -> Center Area (Strengths/Weaknesses and 30-day heatmap) -> Menu Cards.
* **Responsive Behaviour**:
  * *Mobile*: Stacked vertical cards.
  * *Tablet/Desktop*: Two-column grid (Left: Stats & Heatmap; Right: Menu Buttons).

### Components
* **Header Bar**:
  * *Purpose*: Display current profile indicators.
  * *Interactions*: Clicking avatar dropdown opens "Switch Profile" menu.
* **Activity Heatmap**:
  * *Purpose*: Visual grid showing practice history over past 30 days.
  * *Behaviour*: Squares color depth maps to correct questions count. Hover shows date and completed count.
* **Wrong Question Card**:
  * *Purpose*: Quick-access count of unresolved mistakes.
  * *Behaviour*: Displays red/warning badge with number of incorrect equations. Disabled if count $= 0$.

### Validation
* None.

### States
* **Empty (New Profile)**: Heatmap blank (grey tiles), Streak $= 0$, Stars $= 0$, "Wrong Questions" shows 0 items.
* **Populated**: Displays active user progress metrics.

### Navigation
* **Previous Screen**: Profile Selector.
* **Next Screens**:
  * [Stage Selection](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#4-stagemode-selection-screen)
  * [Star Shop](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#9-star-shop-screen)
  * [Wrong Question Book](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#8-wrong-question-book-screen)
  * [Statistics](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#10-statistics-screen)
  * [Settings](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#11-settings-screen)

---

## 4. Stage/Mode Selection Screen

### Overview
* **Screen Name**: Stage/Mode Selector
* **Purpose**: Select curriculum stages and pick between Focus and Blitz gameplay modes.
* **User Goals**: Choose target math difficulty or customize an practice set.

### Layout
* **Sections**: Stage Grid, Mode Description Toggle, Custom Mode configuration drawer.
* **Hierarchy**: Stage List -> Mode Tabs (Focus vs Blitz) -> Start Quest Button.
* **Responsive Behaviour**:
  * *Mobile*: Single vertical scroll list.
  * *Tablet/Desktop*: Split layouts (Left: Stage Selection Grid; Right: Mode Settings Panel).

### Components
* **Stage Card**:
  * *Purpose*: Choose difficulty mapping to PMC.
  * *Details*: Title (e.g. Stage 2), Irish class level (1st & 2nd Class), topics (Addition/Subtraction).
  * *States*: Selected (highlight outline), Locked (requires progress check, if configured).
* **Mode Toggles**:
  * *Purpose*: Select Focus (untimed) or Blitz (timed).
  * *Interactions*: Clicking updates description text below (e.g. "60s sprint, combos!").
* **Custom Mode Configuration Panel**:
  * *Purpose*: Granular control for parents/teachers.
  * *Inputs*: Arithmetic operation checkboxes ($+, -, \times, \div$), Number Range slider, toggles for Negatives, Decimals, Remainders, and Indices.
  * *Visibility Rules*: Slides open only when "Custom Stage" is selected.
* **Difficulty Selector** (Custom Mode only):
  * *Purpose*: Set the initial difficulty level for the Custom Mode practice session.
  * *Options*: Easy, Normal, Hard, Expert.
  * *Behaviour*: Affects operand complexity, expression depth, bracket usage, and negative number probability at session start. The in-session adaptive difficulty engine (PR-6.1–PR-6.3) further adjusts complexity based on live performance.
  * *Default*: Normal.
  * *Visibility Rules*: Only visible when "Custom Stage" is selected, displayed below the Number Range slider.

### Validation
* Custom Config: At least one operation checkbox must be active.

### States
* Default states match last played settings.

### Navigation
* **Previous Screen**: Dashboard.
* **Next Screen**: [Gameplay Screen](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#5-gameplay-screen-focus-mode) (Focus or Blitz).

---

## 5. Gameplay Screen (Focus Mode)

### Overview
* **Screen Name**: Focus Gameplay Screen
* **Purpose**: Main learning interface for self-paced practice.
* **User Goals**: Answer 10 arithmetic questions, review progress, and submit when ready.

### Layout
* **Sections**: Navigation Header, Session Progress Bar, Mascot Feedback Block, Active Question Display, Custom Numpad, Action Row.
* **Hierarchy**: Navigation Row (Back/Next) -> Progress Indicator -> Mascot & Bubble -> Equation -> Input Area -> Numpad.
* **Responsive Behaviour**: Custom keyboard adjusts spacing to maximize touch surface on tablet/iPad interfaces. Minimum spacing kept to prevent mis-taps.

### Components
* **Progress Bar**:
  * *Purpose*: Tracks completion of the 10 questions.
  * *Interactions*: Hovering/tapping markers allows navigating directly to that question.
  * *States*: Unanswered (grey), Current (highlight), Correct (green/checkmark), Incorrect (yellow/dot).
* **Mascot Alert Panel**:
  * *Purpose*: Display non-stress mascot behavior (Owl 🦉).
  * *States*: Puzzled (wrong answer), Celebrating (correct sum), Sleeping (idle), Thinking (focusing).
* **Custom Numeric Keyboard**:
  * *Purpose*: Touch-optimized digit entry.
  * *Layout Components*: Digit buttons `0-9`, backspace `⌫`, and operational modifiers (`-`, `.`, `R`).
  * *Visibility Rules (Keyboard Layout)*:
    * *Stage 1*: Only `0-9` and `⌫` visible.
    * *Stage 2 & 3*: Adds `R` button.
    * *Stage 4*: Full layout (adds `-`, `.`, `R`).
    * *Stage 0 (Custom Mode)*: Full layout (adds `-`, `.`, `R`).
* **Hint Panel**:
  * *Purpose*: Scaffold arithmetic concepts.
  * *States*: Hidden, Visible (slides in below Mascot bubble after 2 consecutive wrong entries on a question).

### Validation
* Max answer length limited to 6 characters.

### States
* **Unanswered**: Prompt placeholder "?" shown.
* **Draft Answer**: Answer written but unsubmitted. Submit button active.
* **Success State**: Correct answer submitted. Highlight green, show next CTA.
* **Incorrect State**: Redo allowed. Visual hint option appears.

### Navigation
* **Previous Screen**: Stage Selection.
* **Exit Action**: Header Quit -> triggers **Quit Modal**.
* **Next Screen**: [Result Screen](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#7-result-screen) (after 10th submission).

---

## 6. Gameplay Screen (Blitz Mode)

### Overview
* **Screen Name**: Blitz Gameplay Screen
* **Purpose**: Time-constrained speed training.
* **User Goals**: Answer as many equations as possible before timer expires, maximizing streaks and combos.

### Layout
* **Sections**: Circular Timer Badge, Combo Banner, Equation Display, Answer Box, Custom Virtual Keyboard, Control Bar (Pause).
* **Hierarchy**: Combo Count + Timer -> Equation -> Input -> Keyboard -> Control Bar.
* **Responsive Behaviour**: Absolute center positioning for equation to minimize pupil eye movement during rapid calculation.

### Components
* **Blitz Timer (60s)**:
  * *Purpose*: Track session duration.
  * *Behaviour*: Standard countdown. Color changes (Green -> Yellow at 15s -> Red/Flashing at 5s).
* **Combo Tracker**:
  * *Purpose*: Display correct answer streaks.
  * *States*: Standard (1x), Combo Active (5+ correct: glows, displays "+10% Stars multiplier").
* **Pause Button**:
  * *Purpose*: Temporarily freeze sprint.
  * *Action*: Stops countdown, blurs screen layout, and overlays "Game Paused".

### Validation
* Input automatically checked upon submitting.

### States
* **Countdown Start**: 3s visual timer blocks interface.
* **Paused**: Gameplay hidden, keyboard inactive.
* **Times Up**: Inputs locked.

### Navigation
* **Previous Screen**: Stage Selection.
* **Next Screen**: [Result Screen](file:///Users/victorxu/projects/maths_quest/docs/Screen-Specs.md#7-result-screen) (triggered on timer expire).

---

## 7. Result Screen

### Overview
* **Screen Name**: Result Screen
* **Purpose**: Display performance summaries and award cosmetic items/stars.
* **User Goals**: View correct rates, check star payouts, identify mistakes, and decide next action.

### Layout
* **Sections**: Trophy Badge, Stats Cards Grid, Star Shop Reward Alert, Wrong Questions Preview, Action Buttons.
* **Hierarchy**: Title (Quest Complete) -> Final Stats Block -> Earned Rewards -> Wrong Questions -> Retry / Menu buttons.
* **Responsive Behaviour**: Stacked stats grids on mobile; side-by-side grid panels on tablet views.

### Components
* **Trophy Badge**:
  * *Purpose*: Reward visual highlight.
  * *States*: Gold (100% accuracy), Silver (80-99%), Bronze (<80%).
* **Earned Stars Counter**:
  * *Purpose*: Animate addition of stars to user's wallet.
  * *Behaviour*: Count counts up while star animations burst.
* **Wrong Question Preview Widget**:
  * *Purpose*: Lists missed items.
  * *Interactions*: Click question card to practice it immediately.

### Validation
* None.

### States
* **Perfect Score**: Confetti animation triggered.
* **Standard Completion**: Normal summary.

### Navigation
* **Next Screens**: Stage Selection (Replay) or Dashboard.

---

## 8. Wrong Question Book Screen

### Overview
* **Screen Name**: Wrong Question Book
* **Purpose**: Sandbox containing arithmetic equations missed during sessions.
* **User Goals**: Target and clear mathematical conceptual errors.

### Layout
* **Sections**: Summary header, filter sidebar (Stage / Operator selectors), Question List, "Clear Book" action.
* **Hierarchy**: Unresolved count -> Filters -> Main scroll list of cards -> Action footer.
* **Responsive Behaviour**: Filter options wrap to horizontal slider row on small phone screens.

### Components
* **Mistake Card**:
  * *Purpose*: Displays equation, user incorrect entry, and correct answer comparison.
  * *Interactions*: Clicking "Practice" launches single-item game view.
  * *States*: Unresolved (red bullet), Partially Resolved (1 correct checkmark, yellow bullet).
* **Filter Badges**:
  * *Purpose*: Narrow down book items.
  * *Options*: All, Addition, Subtraction, Multiplication, Division.

### Validation
* Requires double consecutive correct retries to clear a book entry.

### States
* **Empty**: Screen shows positive celebration illustration: "All clear! Excellent work!".
* **Populated**: Interactive grid list.

### Navigation
* **Previous Screen**: Dashboard.
* **Next Screen**: Gameplay Focus Mode (Retry session).

---

## 9. Star Shop Screen

### Overview
* **Screen Name**: Star Shop
* **Purpose**: Spend earned stars on cosmetic customizations.
* **User Goals**: Unlock new avatars and buy new background skins.

### Layout
* **Sections**: Wallet Status Header, Shop Category Tabs (Avatars, Themes, Cosmetics), Grid of Items.
* **Hierarchy**: Stars Balance Banner -> Tab bar -> Item Card Grid.
* **Responsive Behaviour**: Responsive CSS grid wrapping item columns based on width ($2 \text{ to } 4$ columns).

### Components
* **Shop Item Card**:
  * *Purpose*: Details a buyable item.
  * *States*:
    * *Locked*: Displays lock icon, name, and star price button.
    * *Unlocked (Unequipped)*: Displays "Equip" CTA.
    * *Equipped*: Displays highlighted green checkmark "Active".
  * *Interactions*: Clicking pricing triggers Purchase confirmation modal. Clicking "Equip" applies changes immediately.

### Validation
* **Wallet Balance check**: Purchase action validates if `currentStars >= itemPrice`.

### States
* **Insufficient Funds**: Price tag disabled; turns light red.

### Navigation
* **Previous Screen**: Dashboard.
* **Exit**: Return to Dashboard.

---

## 10. Statistics Screen

### Overview
* **Screen Name**: Statistics Dashboard
* **Purpose**: Parent and pupil dashboard detailing progress.
* **User Goals**: Review strengths, view accuracy metrics, and check activity patterns.

### Layout
* **Sections**: Profile Summary, Performance Radar Chart, Operator Strengths Grid, Session History Table.
* **Hierarchy**: Overall Accuracy -> Strengths Grid -> Heatmap -> History Table.
* **Responsive Behaviour**: Radar charts shrink to fit screen; grid columns collapse dynamically.

### Components
* **Strengths Grid**:
  * *Purpose*: Group metrics by math operator.
  * *Visual*: High-contrast progress bar (percentage correct) next to each operation symbol ($+, -, \times, \div$).
* **Session History Log**:
  * *Purpose*: List of recent 30 practices.
  * *Data columns*: Date, Mode, Accuracy, Stars, Elapsed Time.

### Validation
* None.

### States
* **Aggregated**: Logs older than 30 entries automatically compress to aggregate scores in storage to prevent memory overflow.

### Navigation
* **Previous Screen**: Dashboard.

---

## 11. Settings Screen

### Overview
* **Screen Name**: Settings Panel
* **Purpose**: System configurations, language updates, accessibility toggles, and data backups.
* **User Goals**: Configure app defaults, activate Gaelscoil Irish translations, turn on dyslexia-friendly fonts, and export/import progress.

### Layout
* **Sections**: General (Language, Font, Pastel Background), Accessibility (Reduced Motion, High Contrast), Backup & Restore.
* **Hierarchy**: Language Selection -> Accessibility options -> Data utilities -> App version footer.

### Components
* **Gaelscoil Language Toggle**:
  * *Purpose*: Switch app labels to Irish.
  * *Behaviour*: Translates UI buttons and categories (Arithmetic operators).
* **Dyslexia Font Switch**:
  * *Purpose*: Toggle body text font from default to Verdana/OpenDyslexic.
* **Pastel Cream Theme Toggle**:
  * *Purpose*: Set background color to `#F4F1EA` to reduce eye strain.
* **Backup/Restore Actions**:
  * *Purpose*: Click to trigger JSON download/upload.

### Validation
* JSON validation checks schema constraints before writing backup imports to `LocalStorage`.

### States
* **Save Success Toast**: Notifies settings have updated successfully.

### Navigation
* **Previous Screen**: Dashboard or Profile Selector.

---

## 12. Achievements Screen

### Overview
* **Screen Name**: Achievements Gallery
* **Purpose**: Display all available achievements and their unlock status for the active profile.
* **User Goals**: View progress toward milestones, celebrate unlocked achievements, and track what is left to earn.

### Layout
* **Sections**: Achievement Grid.
* **Hierarchy**: Page Title → Achievement Cards Grid.
* **Responsive Behaviour**:
  * *Mobile*: 1-column stacked list.
  * *Tablet*: 2-column grid.
  * *Desktop*: 3-column grid.

### Components
* **Achievement Card**:
  * *Purpose*: Show a single achievement's status.
  * *Details*: Icon (emoji or SVG), title, description, star reward badge.
  * *States*:
    * **Locked**: Greyed out icon, description shows unlock condition, no date.
    * **Unlocked**: Full-color icon, green checkmark overlay, unlock date displayed, star reward shown as "Earned ⭐".
  * *Interactions*: Tapping an unlocked achievement card shows a brief celebratory animation replay (confetti burst). No action on locked cards.
* **Progress Summary Banner**:
  * *Purpose*: Shows "X / 11 Achievements Unlocked" at the top of the screen.

### Navigation
* **Previous Screen**: Dashboard.
