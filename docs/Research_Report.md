# Research Report: Irish Primary Maths Practice (Maths Quest)

## Executive Summary
**Maths Quest** is a client-side Web and Progressive Web Application (PWA) designed for primary school pupils in Ireland (ages 4–12). The application bridges the gap between traditional arithmetic practice worksheets and distracting video games. It aligns strictly with the **Irish Primary Mathematics Curriculum (PMC)** Number Strand, providing a zero-pressure, gamified learning experience with offline capabilities, multi-profile support, and local-only data persistence.

This report evaluates the market opportunity, competitor gaps, curriculum requirements, child-centric accessibility patterns (WCAG 2.2 AA), and the technical feasibility of building a serverless, local-storage-based application.

---

## Research Objectives
1. **Curriculum Alignment**: Detail the mapping of the four PMC stages to concrete arithmetic operations and number ranges.
2. **Competitor Landscaping**: Analyze major tools in the Irish market (e.g., IXL, Mathletics, Folens) to identify key differentiators.
3. **Child UX & Accessibility**: Establish design patterns for touch targets, custom keyboards, and dyslexia-friendly typography for ages 4–12.
4. **Data Persistence Risk Assessment**: Evaluate the reliability, capacity limits, and eviction policies of browser `LocalStorage` in offline PWAs.

---

## Key Assumptions
* **A1: Local Engagement**: Cosmetic-only rewards in a virtual "Star Shop" (avatars, sound profiles, color themes) are sufficient to sustain daily practice habits without complex game loops.
* **A2: Device Sharing**: Multiple siblings or classroom pupils share a single physical device (e.g., an iPad), necessitating local multi-profile management.
* **A3: Device & Connectivity Independence**: The app must function fully in rural Ireland where internet connectivity is inconsistent, necessitating robust offline-first PWA caching.
* **A4: Local Persistence**: Users accept that clearing browser data or changing devices will delete their progress unless they manually export/import their backup JSON.

---

## Market Analysis
The Irish primary education landscape is undergoing a transition to the new **Primary Curriculum Framework (2023)**. This framework shifts focus from rigid rote learning to flexible "progression continua," active mathematical processes, and conceptual connections. 

There are approximately 3,300 primary schools in Ireland serving over 560,000 pupils. A significant portion of schools use tablets (primarily iPads) for classroom activities. Parents are actively seeking supplementary educational tools that:
1. Prevent screen time addiction (no addictive gameplay loops).
2. Protect child privacy (strict GDPR compliance).
3. Do not require recurring monthly subscriptions.

---

## Customer Segments

### 1. Primary School Pupils (Ages 4–12)
* **Junior/Senior Infants (Ages 4–6)**: Need highly visual, icon-driven, low-text interfaces with physical-concept hints and large touch targets.
* **1st–4th Class (Ages 6–10)**: Developing fluent arithmetic recall. Motivated by cosmetic customization, combos, and streaks.
* **5th–6th Class (Ages 10–12)**: Mastering advanced concepts (decimals, negative numbers, BOMDAS, indices). Require clean, non-babyish layouts.

### 2. Parents
* Seeking safe, distraction-free educational options.
* Concerned about hidden trackers, ads, and accidental in-app purchases.
* Value simple progress dashboards to verify daily practice.

---

## User Pain Points
* **Math Anxiety**: High-pressure timers and penalizing scoring systems (e.g., losing progress points for a single mistake) induce anxiety and discourage struggling pupils.
* **Gamification Distraction**: Many "educational" games feature elaborate storylines, battles, and avatar gear that consume 80% of active screen time, leaving only 20% for actual learning.
* **Lack of Curriculum Alignment**: Global math apps use non-local terminology (e.g., "Parentheses" instead of "Brackets," US-centric currency, or "Common Core" grade mappings that do not correspond to Irish class levels).
* **High Financial Barriers**: Subscriptions for top-tier platforms (e.g., IXL) are costly for families with multiple children.

---

## Competitor Analysis

| Platform | Target Audience | Key Strengths | Shortcomings / Pain Points | Maths Quest Differentiator |
| :--- | :--- | :--- | :--- | :--- |
| **IXL Math** | Global (K-12) | Exhaustive question database; detailed parental analytics. | Punitive scoring (SmartScore resets heavily on error); expensive; generic localized content. | **Zero-pressure progression**; no negative scoring; free and ad-free. |
| **Mathletics** | Global (Primary) | High engagement; competitive "Live Mathletics" multiplayer. | Subscription-based; competitive focus can alienate anxious pupils; requires constant internet. | **Offline-first design**; cosmetic-only, cooperative/individual gamification. |
| **Folens / CJ Fallon Digital** | Ireland (Primary) | Strict Irish PMC alignment; matches school textbooks. | Static PDF/eReader style; poor interactivity; restricted to school logins; low engagement. | **Highly interactive game loops**; modern client-side dynamic generation. |
| **Khan Academy** | Global (All Ages) | High-quality instructional videos; 100% free. | Lecture-heavy; lacks micro-gamification for infants; non-Irish curriculum terminology. | **Local curriculum mapping**; visual gamification customized for Irish class levels. |

---

## Technology Landscape
* **Vite & React**: Ensures extremely fast development cycles and optimized, small production bundles.
* **Tailwind CSS**: Rapid UI development with custom theme variables linked directly to CSS custom properties.
* **PWA (Progressive Web App)**: Utilizes a Service Worker to cache the application shell and assets, enabling instant load times and offline execution.
* **Cloudflare Pages**: High-speed global CDN, hosting static files with zero server-side maintenance and automatic SSL.

---

## Industry Trends
1. **Privacy by Design**: Moving away from collecting child data. Zero-backend architectures naturally avoid COPPA and GDPR compliance issues.
2. **Mental Well-being in EdTech**: Shifting away from red-colored error marks, buzzing sounds, and countdown timers toward growth-mindset reinforcement (e.g., "Try again" hints).
3. **PWA Adoption**: Web apps matching native app capabilities (standalone install icons, offline functionality) without App Store gatekeeping.

---

## Regulatory Considerations (GDPR & COPPA)
Because Maths Quest is deployed in Ireland, it must comply with the **General Data Protection Regulation (GDPR)** and the Irish Data Protection Act.
* **Compliance Strategy**: By storing 100% of data locally on the user's device (`LocalStorage`) and having no remote API, the application does not collect, process, or transmit Personal Data.
* **Privacy Statement**: The application's info page must clearly state: *"No personal data is collected or transmitted. All progress is stored strictly on this device."*

---

## Business Risks
* **Discovery and Adoption**: Without a marketing budget or presence in official app stores, organic web traffic will be the primary driver.
* **Cosmetic Fatigue**: If the Star Shop lacks variety, pupils may lose motivation once they unlock their preferred theme/avatar.
* **Data Loss Frustration**: Pupils might lose streaks or shop progress if browser cookies/site data are cleared.

---

## Technical Risks

### 1. Browser LocalStorage Eviction (High Risk)
* **Risk**: Under low-storage conditions, browsers (especially Safari on iOS/iPadOS) may automatically evict `LocalStorage` data for origins that have not been visited recently or have high cache footprints.
* **Mitigation**:
  1. Implement the **StorageManager API** (`navigator.storage.persist()`) to request persistent storage permissions.
  2. Implement a strict **history rotation algorithm**. Instead of storing infinite session history logs, keep only the last 30 detailed sessions, and roll older sessions into permanent, lightweight aggregate stats.
  3. Offer a prominent, single-click backup export button that triggers a JSON download.

### 2. Custom Virtual Keyboard Input Handling (Medium Risk)
* **Risk**: Bypassing the native iOS/Android keyboard is necessary to restrict input options (e.g., numbers, minus, decimal only) and prevent OS layout shifts. However, custom keyboards can suffer from touch latency and zoom issues on mobile Safari.
* **Mitigation**:
  1. Add `touch-action: manipulation` to CSS to eliminate the 300ms touch delay on mobile browsers.
  2. Prevent default zoom behaviors on input fields by setting `<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">` or using non-input text fields styled as inputs.

---

## Opportunity Assessment

### Stage-to-Curriculum Mapping Proposal
To ensure perfect curriculum alignment, the four Stages of the application are mapped to the Irish primary school class levels:

| Stage | Class Levels | Target Ages | Arithmetic Focus (PMC Number Strand) | Number Range |
| :--- | :--- | :--- | :--- | :--- |
| **Stage 1** | Junior & Senior Infants | 4–6 | Counting, representation, simple addition and subtraction (no borrowing/carrying). | Numbers 0 to 10 |
| **Stage 2** | 1st & 2nd Class | 6–8 | Place value, addition and subtraction with carrying/borrowing. | Numbers 0 to 99 |
| **Stage 3** | 3rd & 4th Class | 8–10 | Multi-digit addition/subtraction, multiplication/division tables, exact division. | Numbers 0 to 999 |
| **Stage 4** | 5th & 6th Class | 10–12 | Decimals, negative numbers, indices (square/cube), order of operations (BOMDAS). | Numbers -999 to 9999 |

---

## Recommended Opportunities

### 1. Gaelscoileanna Language Toggle
Over 60,000 pupils in Ireland attend Irish-medium primary schools (Gaelscoileanna). Providing a simple toggle to translate instructions and math terms (e.g., *Addition* $\rightarrow$ *Suimiú*, *Subtraction* $\rightarrow$ *Dúalacán*, *Brackets* $\rightarrow$ *Lúbóga*) would provide a massive competitive advantage and drive school adoption.

### 2. Dyslexia-Friendly Layout (WCAG 2.2 AA)
Implement the following CSS system configuration:
* Support the **OpenDyslexic** or clean **Verdana** font face.
* Establish a default line spacing of **1.5** and letter spacing of **0.15em**.
* Use cream or soft pastel backgrounds (`#F4F1EA`) instead of high-glare pure white to reduce visual stress.

---

## Recommended Scope (GA v1.0)
* **Equation Generation Engine**: Focus exclusively on the arithmetic Number Strand. Avoid algebra, fractions, geometry, or money for the initial release to maintain focus.
* **Local Storage Structure**:
  * Limit `maths_app_history_<profileId>` to a maximum of 30 historical logs.
  * Auto-prune and merge logs older than 30 days into `maths_app_statistics`.
* **Custom Virtual Keyboard**: Display keys dynamically based on the stage:
  * Stage 1: Digits `0-9`, `Delete`.
  * Stage 2 & 3: Digits `0-9`, `Delete`, `R` (for division remainders).
  * Stage 4: Digits `0-9`, `Delete`, `-` (negatives), `.` (decimals), `R`.
* **Development Methodology**: Strictly employ Test-Driven Development (TDD) for the implementation of the equation generation engine, store mechanisms, and helper utilities. All code must be covered by pre-written, failing test cases before implementation begins. Integrate Playwright or a similar browser simulator for End-to-End (E2E) testing to validate custom virtual keyboard behavior, PWA offline capabilities, accessibility adjustments, and the overall user experience.

---

## Open Questions
1. **Irish Translation**: Should we launch GA v1.0 with bilingual English/Gaeilge support, or defer Gaeilge to a post-launch roadmap?
2. **Audio Asset Management**: What is the budget/source for royalty-free audio files (for click feedback, streaks, and mute soundtrack loops) to keep bundle sizes low?
3. **Statistics Heatmap Scope**: Should the activity heatmap track the last 30 days or the entire calendar year (which requires significantly more storage)?

---

## Research References
1. **National Council for Curriculum and Assessment (NCCA)**: *Primary Mathematics Curriculum (PMC) Specification (2023)*.
2. **W3C**: *Web Content Accessibility Guidelines (WCAG) 2.2*.
3. **Nielsen Norman Group**: *Designing Web Interfaces for Children (Ages 3-12)*.
4. **MDN Web Docs**: *StorageManager API and Browser Quota Management*.
