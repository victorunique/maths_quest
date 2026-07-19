# Maths Quest - Product Requirements Document (PRD)

## 1. Executive Summary
**Maths Quest** is a client-side Web and Progressive Web Application (PWA) designed for primary school pupils in Ireland (ages 4–12). The application bridges the gap between traditional arithmetic practice worksheets and distracting video games. It aligns strictly with the **Irish Primary Mathematics Curriculum (PMC)** Number Strand, providing a zero-pressure, gamified learning experience with offline capabilities, multi-profile support, and local-only data persistence.

---

## 2. Background
The primary education system in Ireland is transitioning to the new **Primary Curriculum Framework (2023)**, which emphasizes active mathematical processes, conceptual understanding, and connection building over rote memorization. Classrooms are increasingly tablet-oriented (specifically iPads). 

Many existing EdTech tools fail to meet this moment, presenting high-stress environments, globalized curricula lacking local terminology, or gameplay distractions that overshadow math practice. Maths Quest addresses this gap as a curriculum-aligned, child-safe, and parent-trusted tool built for Irish schools and homes.

---

## 3. Problem Statement
1. **Math Anxiety**: High-pressure timers and penalizing scoring systems (e.g., losing progress points for a single mistake) induce anxiety and discourage struggling pupils.
2. **Gamification Distraction**: Many "educational" games feature elaborate storylines, battles, and avatar gear that consume 80% of active screen time, leaving only 20% for actual learning.
3. **Lack of Curriculum Alignment**: Global math apps use non-local terminology (e.g., "Parentheses" instead of "Brackets," US-centric currency, or "Common Core" grade mappings that do not correspond to Irish class levels).
4. **Privacy and Safety Concerns**: Parents are concerned about trackers, ads, and accidental in-app purchases.
5. **High Financial Barriers**: Subscriptions for top-tier platforms (e.g., IXL) are costly for families with multiple children.

---

## 4. Product Vision Alignment
Maths Quest is built on three core pillars:
* **Curriculum-First**: Mapped directly to the Irish Primary Mathematics Curriculum (Number Strand) from Junior Infants to 6th Class.
* **Child-First**: Sized touch targets (minimum 44x44pt, physical 7-10mm), simplified layouts, and touch-optimized custom numeric keyboards.
* **Zero-Pressure**: No punitive scoring systems, red markers, or stress-inducing timers in standard mode.
* **Privacy-First**: No personal data collection, tracking, or backend sync.
* **Accessibility-First**: Built to meet WCAG 2.2 AA standards (dyslexia-friendly options, high contrast, reduced motion support).

---

## 5. Goals
- **Client-Side Autonomy**: 100% static application running entirely in the browser with local storage.
- **Engaging Daily Practice**: Motivate students through a virtual economy (Star Shop) for cosmetic custom assets without adding gameplay overhead.
- **Multi-Sibling Support**: Allow multiple user profiles on a single device, enabling sharing.
- **Offline Reliability**: Full offline functionality to support pupils in regions with unstable internet access.

---

## 6. Non-goals
- **No Backend Servers or Services**: No databases, APIs, serverless functions, or cloud sync.
- **No User Accounts / Auth**: No passwords, logins, or social logins.
- **No Online Multiplayer or Social Features**: No chat, multiplayer matchmaking, or global leaderboards.
- **No Non-Arithmetic Curriculum Strands**: Algebra, fractions, geometry, money, time, measurement, and statistics are out of scope for GA v1.0.
- **No Monetization**: 100% free, no ads, no in-app purchases.
- **No Advanced Input Technologies**: No voice control, handwriting recognition, or canvas-based drawing input.
- **No Audio Features**: No sound effects, background music, or spoken voice feedback.

---

## 7. Target Users
1. **Primary School Pupils (Ages 4–12)** in Ireland.
2. **Parents** looking for a safe, educational, ad-free tool for home practice.
3. **Primary Educators** seeking classroom-compatible tablet practice tools.

---

## 8. Personas
### Sean (Age 5) - Junior Infants
- **Needs**: Minimal text, highly visual feedback, large touch targets, simple counting hints.
- **Frustrations**: Text-heavy instructions, small buttons, timers.

### Fiona (Age 9) - 3rd Class
- **Needs**: Interactive feedback, customizable themes, self-paced learning to reduce math anxiety.
- **Frustrations**: Losing points or streaks on incorrect answers, stressful red warning marks.

### Oisin (Age 11) - 6th Class
- **Needs**: High-difficulty options (BOMDAS, indices, negatives), clean layouts that don't feel "babyish."
- **Frustrations**: Overly simple math problems, childish interfaces, slow gameplay animations.

### Siobhan (Parent)
- **Needs**: Simple progress dashboards to verify daily practice, data security, easy profile setup for her three children on a single family iPad.
- **Frustrations**: Unexpected subscriptions, tracking ads, children getting distracted by game elements.

---

## 9. User Journeys
### Journey A: Multi-Profile Creation and Onboarding
1. Parent loads the app and sees the Profile Selection screen.
2. Parent clicks "Create Profile," enters a nickname, and selects an starting avatar and color theme.
3. Child selects their profile and enters the Dashboard.

### Journey B: Daily Practice in Focus Mode (Stage 2)
1. Child clicks "Start Journey" on their Dashboard, selects "Stage 2 (1st & 2nd Class)", and chooses "Focus Mode."
2. The system generates 10 progressive arithmetic questions (Addition/Subtraction).
3. The child answers using the custom numeric keyboard. 
4. On question 4, the child makes 2 consecutive errors. The Hint Engine automatically displays a place-value layout visual aid.
5. The child completes the session, earns stars, and returns to the Dashboard.

### Journey C: High-Recall Timed Sprint in Blitz Mode (Stage 4)
1. Older child enters their Stage 4 profile.
2. Child selects "Blitz Mode" and clicks Start.
3. A 60-second timer begins ticking. The custom virtual keyboard shows decimals, negative signs, and division remainders.
4. Child answers arithmetic questions as fast as possible, building combos.
5. Session ends; correct answers are counted, wrong questions are logged in the "Wrong Question Book", and stars are awarded.

### Journey D: Parent backing up data
1. Parent enters settings and clicks "Backup Data".
2. The browser downloads a validated JSON schema file containing all profiles, histories, settings, and statistics.
3. Parent imports the JSON file on a new tablet to restore progress.

---

## 10. User Stories
- **US1**: As a child, I want to create and edit my profile details (avatar, name) so that the app feels personalized.
- **US2**: As a pupil, I want to practice arithmetic without timers (Focus Mode) so I can focus on solving the problems without stress.
- **US3**: As a pupil, I want to play a timed game (Blitz Mode) so I can challenge myself and practice my rapid recall.
- **US4**: As a pupil, I want to buy cosmetic rewards (themes, avatars) in the Star Shop using my earned stars so I feel motivated to practice daily.
- **US5**: As a pupil, I want to see a visual progress chart of my scores so I can feel proud of my progress.
- **US6**: As a pupil in a Gaelscoil, I want to toggle the language to Irish so I can practice math with my school's native terminology.
- **US7**: As a pupil with dyslexia, I want to enable a dyslexia-friendly mode (Verdana or OpenDyslexic font, cream background) so numbers are easier to read.
- **US8**: As a parent, I want to backup and restore all children's profiles via a local JSON file so that we never lose our progress.

---

## 11. Functional Requirements

### 11.1. Multi-Profile Management
- **PR-1.1**: The app must support creating up to 6 distinct profiles, plus a temporary "Guest Mode" profile.
- **PR-1.2**: Each profile configuration must include: Nickname, Avatar Selection, Active Theme, Streak Counter, Star Balance, unlocked Shop items, and a unique identifier (`profileId`).
- **PR-1.3**: Profile selection must serve as the primary landing page upon application start.

### 11.2. Curriculum Arithmetic Engine
The math generator must generate equations dynamically according to the four Irish primary curriculum stages:

| Stage | Class Levels | Target Ages | Arithmetic Focus (PMC Number Strand) | Number Range |
| :--- | :--- | :--- | :--- | :--- |
| **Stage 1** | Junior & Senior Infants | 4–6 | Addition and Subtraction (no carry/borrow). Single operand ranges. | Numbers 0 to 10 |
| **Stage 2** | 1st & 2nd Class | 6–8 | Place value, addition and subtraction with carrying/borrowing. | Numbers 0 to 99 |
| **Stage 3** | 3rd & 4th Class | 8–10 | Multi-digit addition/subtraction, multiplication/division tables, exact division. | Numbers 0 to 999 |
| **Stage 4** | 5th & 6th Class | 10–12 | Decimals, negative numbers, indices (square/cube), order of operations (BOMDAS). | Numbers -999 to 9999 |

- **PR-2.1 (Indices)**: Square indices must span $1^2$ to $12^2$, cube indices must span $1^3$ to $10^3$. Fractional or negative indices are strictly prohibited.
- **PR-2.2 (Division)**: Division operations must generate exact integer answers (Stage 3) or support remainders/decimal results (Stage 4). Division by zero must be prevented.
- **PR-2.3 (BOMDAS)**: Stage 4 composite equations must utilize brackets and order of operations (Addition, Subtraction, Multiplication, Division). Depth must be limited to 3 operators.

### 11.3. Custom Virtual Keyboard Input
- **PR-3.1**: The application must bypass standard OS virtual keyboards and process numeric input exclusively via an on-screen custom keyboard.
- **PR-3.2**: Keyboard layouts must dynamically adjust based on the current Stage:
  - **Stage 1**: Digits `0-9`, `Delete`.
  - **Stage 2 & 3**: Digits `0-9`, `Delete`, `R` (for division remainders, e.g. `5 R 2`).
  - **Stage 4**: Digits `0-9`, `Delete`, `-` (negative toggle), `.` (decimal point), `R`.
  - **Stage 0 (Custom Mode)**: Digits `0-9`, `Delete`, `-`, `.`, `R`.
- **PR-3.3**: The input field must support clear focus states, input character limits (max 6 characters), and numeric validation.

### 11.4. Gameplay Modes
- **PR-4.1 (Focus Mode)**: 
  - Standard session consisting of exactly 10 questions.
  - No time limits per question or session.
  - Users can review answers, skip forward/backward, and edit submissions before final submittal.
- **PR-4.2 (Blitz Mode)**:
  - Timed sprint lasting exactly 60 seconds.
  - Infinite question generation; as soon as a question is answered correctly, the next question is rendered.
  - Accumulates correct count and logs incorrect questions.
- **PR-4.3 (Pause & Resume)**: Allow pauses during game modes (freezes timer in Blitz Mode).
- **PR-4.4 (Mascot Feedback)**: A visual helper mascot (e.g., Owl 🦉) must react dynamically to correct/incorrect responses without using high-pressure red colors.

### 11.5. Interactive Hint Engine
- **PR-5.1**: The Hint Engine must automatically offer guidance after 2 consecutive incorrect answers in Focus Mode.
- **PR-5.2**: Hints must represent scaffolding and not reveal the answer directly:
  - *Addition/Subtraction*: Display visual counting beads or place-value blocks (Stage 1 & 2).
  - *Multiplication*: Display array structures or repeated addition strings.
  - *Division*: Suggest multiplication tables (e.g., "Think: what times 4 equals 12?").
  - *Indices*: Expand exponents (e.g., $4^2 \rightarrow 4 \times 4$).

### 11.6. Adaptive Difficulty
- **PR-6.1**: The difficulty engine must track performance within a Focus Mode session.
- **PR-6.2**: After 3 consecutive correct answers, increase operand ranges and difficulty variables.
- **PR-6.3**: After 2 consecutive incorrect answers, decrease ranges or revert to simpler operations.

### 11.7. Gamification & Star Shop
- **PR-7.1**: Virtual economy:
  - 1 Star earned for a correct answer on the first attempt.
  - 0.5 Stars earned for correct answers on subsequent attempts.
  - Streak multiplier: Correct streaks of 5, 10, or 15 questions award visual combos and bonus stars.
- **PR-7.2**: Star Shop inventory:
  - **Avatars**: 4 unlockable avatars (Astronaut, Robot, Dinosaur, Unicorn) priced at 100 stars each.
  - **Themes**: 5 unlockable themes (Space, Forest, Ocean, Candy, Castle) priced at 250 stars each.
  - **Cosmetics**: Celebration animation effects and profile frames.
- **PR-7.3**: Virtual purchases must be completed client-side with no real money, ads, or external integrations.

### 11.8. Personal Progress & Statistics
- **PR-8.1**: The dashboard must display: total questions solved, overall accuracy, active daily streak, and strengths/weaknesses parsed by arithmetic operator.
- **PR-8.2**: Activity Heatmap: Track daily session activity on a visual grid showing practice frequency over the past 30 days.

### 11.9. Wrong Question Book
- **PR-9.1**: Incorrect answers in Focus and Blitz modes must be auto-saved to the Wrong Question Book.
- **PR-9.2**: Users can select "Retry Wrong Questions" grouped by operator or Stage.
- **PR-9.3**: A question must be automatically removed from the Wrong Question Book once answered correctly twice.

### 11.10. Gaelscoileanna Language Toggle
- **PR-10.1**: A language toggle on the home page and settings must allow users to translate the UI.
- **PR-10.2**: Core translations must cover math terms and buttons:
  - *Addition* $\rightarrow$ *Suimiú*
  - *Subtraction* $\rightarrow$ *Dealú*
  - *Multiplication* $\rightarrow$ *Iolrú*
  - *Division* $\rightarrow$ *Roinnt*
  - *Submit* $\rightarrow$ *Seol*
  - *Hint* $\rightarrow$ *Leide*
- **PR-10.3**: Avoid translating complex mathematical concepts (such as BOMDAS or indices) into Irish Gaeilge to prevent student confusion and avoid complex Irish terminology.

### 11.11. Backup & Restore
- **PR-11.1**: The settings page must provide a "Backup Data" button to compile all profiles and statistics into a formatted JSON.
- **PR-11.2**: An "Import Backup" utility must support uploading the JSON file, performing structural schema validation, and writing to `LocalStorage`.

### 11.12. Achievement System
- **PR-12.1**: The application must track and award achievements based on cumulative progress milestones. Achievements are profile-specific and persist in LocalStorage.
- **PR-12.2**: Achievement definitions:

| Achievement ID | Title | Unlock Condition | Star Reward |
| :--- | :--- | :--- | :--- |
| `first_steps` | First Steps | Answer the first question correctly | 5 |
| `century` | Century | Solve 100 questions in total | 20 |
| `millennium` | Millennium | Solve 1,000 questions in total | 50 |
| `perfect_focus` | Perfect Focus | Score 10/10 in a Focus Mode session | 15 |
| `blitz_master` | Blitz Master | Answer 20+ questions correctly in a single Blitz session | 20 |
| `division_hero` | Division Hero | Answer 50 division questions correctly | 15 |
| `square_genius` | Square Genius | Answer 30 indices questions correctly | 15 |
| `week_warrior` | Week Warrior | Maintain a 7-day practice streak | 25 |
| `monthly_champion` | Monthly Champion | Maintain a 30-day practice streak | 50 |
| `star_collector` | Star Collector | Accumulate 100 total stars earned (lifetime, not current balance) | 10 |
| `theme_collector` | Theme Collector | Unlock all 5 purchasable themes | 30 |

- **PR-12.3**: Each achievement must store and display: icon identifier, title, description, unlock date (`null` if locked), and star reward value.
- **PR-12.4**: Achievements must be viewable from the Dashboard via an "Achievements" navigation card. The Achievements screen must display all achievements in a grid, with locked achievements visually greyed out and unlocked achievements showing the unlock date and a checkmark.
- **PR-12.5**: When an achievement is unlocked for the first time, the application must display a celebratory toast notification overlay showing the achievement title, icon, and star reward earned. The bonus stars must be automatically added to the profile's star balance.

---

## 12. Non-functional Requirements
- **NFR-1 (Performance)**: First Contentful Paint (FCP) must load in less than 2.0 seconds on mobile Safari/Chrome. Lighthouse scores for Performance, Accessibility, Best Practices, and SEO must exceed 95.
- **NFR-2 (Offline-First)**: Fully operational offline utilizing a service worker to cache the application shell and static media.
- **NFR-3 (Accessibility - WCAG 2.2 AA)**:
  - Touch targets must be at least 44x44 CSS pixels.
  - Support high-contrast layout toggle.
  - Support cream pastel background option (`#F4F1EA`) to reduce visual strain.
  - Support a Dyslexia-Friendly font option (e.g. Verdana or OpenDyslexic).
  - Reduced Motion option to disable transitional screen animations.
  - Full screen-reader support via semantic HTML and ARIA attributes.
  - No audio: This application does not contain sound effects or background music, making it quiet and distraction-free by default.
- **NFR-4 (Storage Capacity)**: Limit the detailed logs in local storage to prevent browser eviction. Track detailed history for only the last 30 sessions per profile, and roll up older records into permanent, aggregated metrics.

---

## 13. Business Rules
- **BR-1**: Daily practice streaks increment only if a profile completes at least one 10-question practice set within a calendar day. The streak logic must automatically default to reading the system timezone from the browser's Date API to determine calendar days.
- **BR-2**: Stars are a profile-specific currency and cannot be transferred between profiles.
- **BR-3**: Unlocked Shop items are global to the device or local storage boundary (meaning they are unlocked for the installation instance) but assigned as active on a per-profile basis.
- **BR-4**: Imported backup files completely overwrite the existing browser local storage data for the origin.

---

## 14. Assumptions
- **A-1**: Browser `LocalStorage` is available and has at least 5MB of allocated storage.
- **A-2**: Parents or educators will manually export backups to prevent data loss on device resets.
- **A-3**: Visual cosmetics in the Star Shop are sufficient to keep primary students motivated.

---

## 15. Constraints
- **C-1**: Vite build tool, React framework, TypeScript compiler, and Tailwind CSS framework.
- **C-2**: All application assets must run client-side. No API, backend, or cloud database storage is permitted.
- **C-3**: Strict LocalStorage key names:
  - `maths_app_profiles`
  - `maths_app_history_<profileId>`
  - `maths_app_settings`
  - `maths_app_shop`
  - `maths_app_statistics`
- **C-4**: CSS custom variables must drive the theme system to ensure real-time rendering.

---

## 16. Dependencies
- **D-1**: `StorageManager` browser API for request persistent storage.
- **D-2**: PWA Service Worker specification for asset caching.
- **D-3**: Standard browser JSON parsing and File APIs for backups.

---

## 17. Risks
- **R-1 (LocalStorage Eviction)**: Safari/iOS automatically evicts data if the origin is unvisited or storage is low.
  - *Mitigation*: Trigger `navigator.storage.persist()` on profile creation, restrict detailed logs to the last 30 entries, and provide prominent reminder prompts for backup exports.
- **R-2 (Input Zoom Bug)**: Mobile Safari auto-zooms text input fields if font sizes are less than 16px.
  - *Mitigation*: Custom numeric virtual keyboard bypasses standard input fields. Displayed answer containers will not trigger OS inputs.

---

## 18. Acceptance Criteria
- **AC-1**: Dynamic Equation Generator matches PMC stage specifications under TDD test assertions.
- **AC-2**: Custom Numeric Keyboard shows and hides buttons matching the active profile's class stage.
- **AC-3**: Service Worker functions offline, allowing Maths Quest gameplay and dashboard access without internet connection.
- **AC-4**: Data backup JSON validates against the TypeScript schemas before writing to LocalStorage.
- **AC-5**: Dyslexia font and cream background toggles display correctly across all game and navigation screens.

---

## 19. Success Metrics
- First-load speed under 2 seconds.
- Lighthouse Accessibility score of 100.
- Zero network calls tracked in browser inspector during session gameplay.

---

## 20. Scope
- Progressive stages Stage 1 to Stage 4 mapped to Irish class levels.
- custom touch keyboard, Focus Mode, Blitz Mode, Hint Engine, Star Shop, achievements, dashboard statistics, wrong question book.
- Language toggle: English / Irish.
- Accessibility configurations (cream background, dyslexia fonts).

---

## 21. Future Scope
- Non-arithmetic topics: Fractions, decimals (under Stage 3), percentages, algebra, money, time, geometry.
- School portals: Classroom reporting tools, teacher dashboards, assignments.
- Cloud syncing: Secure optional iCloud/Google Drive cloud backups.

---

## 22. Open Questions
None. (All open questions resolved based on user design input: no audio features required, streak logic defaults to client system timezone, and advanced/complex Gaeilge terminology translations are avoided).

---

## 23. Change Log

| Timestamp | Type | Summary | Sections |
|-----------|------|---------|----------|
| 2026-07-19T15:44:00Z | Add | Created initial PRD from Vision, Constraints, Research Report, and Idea specifications. | All |
| 2026-07-19T15:49:00Z | Replace | Removed audio requirements, simplified Gaeilge translation rules, and resolved timezone logic based on user comments. | Section 6, 8, 10, 11, 12, 13, 22 |
