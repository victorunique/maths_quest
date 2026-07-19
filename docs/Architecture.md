# Maths Quest - Technical Architecture

This document describes the high-level system architecture, module decomposition, data flow, and deployment design for **Maths Quest**.

---

## 1. System Architecture Overview

**Maths Quest** is designed as a client-side Progressive Web Application (PWA). It does not rely on a backend server, remote database, or cloud hosting infrastructure. The entire application runs directly inside the client's web browser, persisting state in `LocalStorage` and loading assets from a local service worker cache.

```mermaid
graph TD
  subgraph Client Browser
    App["React Application Shell"] --> State["React Context State Providers"]
    State --> Hooks["Custom React Hooks (useGameplay, useProfile)"]
    Hooks --> Components["UI Components (custom keyboard, progress bars)"]
    
    State --> MathEngine["Stateless Maths Engine (Equation Generator)"]
    State --> StatsEngine["Statistics Engine (Aggregation & Heatmap)"]
    State --> StorageManager["Storage Manager (Zod Validations)"]
    
    StorageManager --> LocalStorage[("Browser LocalStorage")]
    ServiceWorker["PWA Service Worker"] --> Cache["Cache Storage (HTML/JS/CSS/Assets)"]
  end

  subgraph Hosting
    Cloudflare["Cloudflare CDN (Global Edge)"] --> ServiceWorker
  end
  
  Developer["GitHub push"] --> Pipeline["GitHub Actions CI/CD"]
  Pipeline --> Cloudflare
```

### Key Architectural Characteristics
- **Zero Backend**: All computations (equation generation, answers checking, statistics, shop unlocks) happen client-side. This ensures high response speeds, absolute privacy, and lower operational overhead.
- **Offline-First**: Static files and media are cached locally using service workers. The application can boot up and function entirely offline.
- **Theme Injection**: Styles are structured around tailwind classes and dynamic CSS variables mapped to `:root`. Changing a theme requires writing variable values to root styles, bypassing expensive style regenerations.

---

## 2. Module Decomposition & Directory Structure

The directory structure enforces strict separation of concerns, keeping visual components decoupled from data-processing systems.

```
src/
├── components/   # Pure & high-cohesion UI components (ProfileCard, CustomKeyboard, HintPanel)
├── pages/        # High-level screens representing routes (Dashboard, Shop, Gameplay, Settings)
├── layouts/       # Structural layouts (AppHeader, Footer, MainLayout)
├── hooks/         # Hook interfaces mapping context state directly to UI components
├── context/       # State controllers orchestrating profile, gameplay, and settings lifecycle
├── math/engine/   # Equation generation engine, BOMDAS parses, remainder checkers
├── storage/       # LocalStorage wrapper, backup export/import scripts, Zod validation schemas
├── shop/          # Shop item declarations, pricing tables, and category metadata
├── statistics/    # Session statistics calculations and heatmap grid transformers
├── theme/         # CSS variables mapping and custom theme definitions
├── assets/        # Visual resource icons, SVG files, graphics
├── utils/         # Generic helper routines (UUID generators, date arithmetic)
├── types/         # Typescript definitions and common interfaces
├── constants/     # Core curriculum bounds, layout metrics, and stage configs
└── styles/        # Tailwind directives, font injections, global style declarations
```

### Module Responsibilities

1. **State Contexts (`src/context/`)**:
   - `ProfileContext`: Manages profile lists, handles active selections, processes star earnings, and calls `StorageAPI`.
   - `GameplayContext`: Tracks active questions, current user inputs, streaks, combos, and Blitz timer counters.
   - `SettingsContext`: Handles localization and active accessibility options (such as dyslexia fonts, cream background).
2. **Math Engine (`src/math/engine/`)**:
   - Pure functions that ingest the class stage or custom constraints to construct equations, correct answers, and LaTeX formatting.
3. **Storage Wrapper (`src/storage/`)**:
   - Integrates Zod schemas to compile, compress, validate, and write JSON records to `LocalStorage`.
4. **Statistics Engine (`src/statistics/`)**:
   - Accumulates session scores and groups performance indicators by arithmetic operator (e.g. tracking division accuracy vs. multiplication).
5. **Shop Inventory (`src/shop/`)**:
   - Manages price tables and item validation rules (e.g., verifying if a theme or avatar is already owned before letting a user purchase it).

---

## 3. Core Data Flows

### 3.1. Gameplay Lifecycle Loop

This flowchart highlights how the UI components, Gameplay Context, and Math Engine cooperate during active practice.

```mermaid
sequenceDiagram
    autonumber
    actor Pupil
    participant UI as Gameplay Screen
    participant KB as Custom Virtual Keyboard
    participant Context as Gameplay Context
    participant Engine as Maths Engine
    participant Storage as Storage API

    Pupil->>UI: Select Stage & click Start
    UI->>Context: startSession(mode, stage)
    Context->>Engine: generateEquation(stage)
    Engine-->>Context: Return 10 balanced Equations
    Context-->>UI: Display first question
    
    Pupil->>KB: Press keys (digits, delete, submit)
    KB->>Context: submitAnswer(userAnswer)
    Context->>Engine: verifyAnswer(equation, userAnswer)
    Engine-->>Context: Return comparison (isCorrect)
    
    alt Correct Answer
        Context->>Context: Increment Score, Streak, and Stars
        Context-->>UI: Update screen state, trigger celebration animation
    else Incorrect Answer (attempts < 2)
        Context->>Context: Increment attempt counter
        Context-->>UI: mascot reacts, request retry
    else Incorrect Answer (attempts >= 2)
        Context->>Context: Triggers Hint Panel visual aid
        Context-->>UI: Display hint
    end

    Context-->>UI: Show Next Button / Auto-advance
    Pupil->>UI: Click Next
    Context->>UI: Render next question
    
    Note over UI,Context: Once all 10 questions are solved:
    Context->>Context: Calculate final metrics
    Context->>Storage: completePracticeSession(sessionDetails)
    Storage->>Storage: Update Statistics & prune history to 30 records
    Context-->>UI: Route to Results Screen
```

---

## 4. Accessibility & Responsive Design Integration

To fulfill **NFR-3 (WCAG 2.2 AA)** and optimize layouts for iPad/Tablet screens, the system implements:

- **Touch Target Scaling**: Minimum layout padding forces button bounding boxes to at least $44 \times 44$ CSS pixels ($7\text{mm} - 10\text{mm}$ physical size on tablets).
- **CSS Variables driven Contrast**: All core color codes are mapped to tailwind themes using variables (e.g., `--color-primary`, `--color-background`). When the accessibility settings toggle cream background or high contrast, JavaScript overrides these properties on the document root element.
- **Font Face Swapping**: Selecting the Dyslexia-Friendly toggle sets the font family rule `font-custom` to `OpenDyslexic` or `Verdana` on the HTML body.
- **Bypassing OS Keyboards**: By intercepting touch focus on equation containers and using a purely absolute-positioned custom keyboard grid, the system completely avoids screen shifting and OS zoom bugs.

---

## 5. Security & Client Safety

- **No Remote Servers (GDPR/COPPA)**: Since no personal details (emails, passwords, names) leave the local device boundary, the system naturally complies with child privacy protection regulations.
- **Input Sanitization**: Numeric keyboards enforce strict value characters. The system completely bypasses generic text inputs, preventing raw HTML, markdown, or cross-site scripting (XSS) injections in answers or profile nickname inputs.
- **Content Security Policy (CSP)**: Set strict script headers to prohibit inline eval utilities and external JavaScript network requests, mitigating local storage scraping risk.

---

## 6. Scalability, Reliability & Observability

- **Scalability**: Hosting on Cloudflare Pages guarantees edge network distribution. Static HTML/JS files are cached on CDN nodes globally, providing near-instant loading times.
- **Storage Protection & Safari Eviction (Safari/iOS)**:
  - **StorageManager API**: The application invokes `navigator.storage.persist()` on profile creation to request origin protection, making the browser prioritize Maths Quest data under low storage pressure.
  - **Aggregated Summaries**: Older detailed history items are discarded and aggregated into summary keys, protecting LocalStorage from scaling beyond limits (always maintaining storage under $500\text{KB}$, well below the standard browser $5\text{MB}$ limit).
- **Import/Export Validation**: Imports validate fields (such as checking if streak values are integer numbers) preventing application crashes from corrupted config imports.
- **Observability**: Built-in React Error Boundaries wrap layout screens to capture runtime script errors, presenting a clean Gaelscoileanna-compliant fallback message: "Oops! Something went wrong / Óbh ó! Tharla earráid."
