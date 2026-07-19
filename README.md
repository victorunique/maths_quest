# Maths Quest - Irish Primary Maths Practice

An interactive, curriculum-aligned mathematics practice web application for primary school pupils (ages 4–12) in Ireland. Designed to bridge the gap between traditional arithmetic practice and engaging games, focusing strictly on learning and encouraging daily practice through a stress-free, ad-free cosmetic reward system.

---

## Project Background
Many math practice applications introduce excessive game mechanics (such as role-playing battles) that distract from actual arithmetic practice. Conversely, traditional practice tools can be dry, stressful, or put heavy time pressure on children, causing math anxiety. 

**Maths Quest** provides a child-friendly solution that:
* Focuses entirely on primary math curriculum learning.
* Implements gamification strictly via a virtual cosmetic shop (Star Shop) without distracting story elements.
* Followes a zero-pressure design philosophy with standard practice focus modes having no time limits and helpful hints that guide rather than penalize.

---

## Architecture Overview
The application is built as a static client-side Progressive Web Application (PWA):

* **Frontend**: React, TypeScript, and Vite.
* **Styling & Themes**: Tailwind CSS for UI layout, combined with dynamic CSS variables (custom properties) to load cosmetic themes instantly without style injections.
* **Storage**: Browser-based offline data persistence utilizing `LocalStorage` under strict limits to prevent data eviction.
* **Deployment**: Static CDN hosting via Cloudflare Pages with automated GitHub actions pipelines.
* **Architecture Rules**: Zero remote servers, zero backend databases, and zero external analytics/tracking scripts.

---

## Design Principles
1. **Curriculum-First**: Mapped directly to the Irish Primary Mathematics Curriculum (Number Strand) from Junior Infants to 6th Class.
2. **Child-First**: Sized touch targets (minimum 44x44pt, physical 7-10mm), simplified layouts, and touch-optimized custom numeric keyboards.
3. **Zero-Pressure**: No punitive scoring systems, red markers, or stress-inducing timers in standard mode.
4. **Privacy-First**: No personal data collection, tracking, or backend sync.
5. **Accessibility-First**: Built to meet WCAG 2.2 AA standards (dyslexia-friendly options, high contrast, reduced motion support).

---

## Folder Structure
The codebase strictly follows this directory layout:
```
src/
├── components/   # High-cohesion UI components
├── pages/        # Main screen components
├── layouts/       # Common page shells
├── hooks/         # Custom React hooks
├── context/       # React Context providers for state management
├── math/engine/   # Equation generation and verification engine
├── storage/       # LocalStorage APIs and schema validation
├── shop/          # Shop item definitions and unlocks
├── statistics/    # Data aggregation and stats calculation
├── theme/         # CSS Variable theme definitions
├── assets/        # Visual resources and assets
├── utils/         # Generic helper functions
├── types/         # TypeScript interface/type declarations
├── constants/     # Global configurations and game parameters
└── styles/        # Tailwind directives and CSS definitions
```

---

## Getting Started

### Prerequisites
* **Node.js**: Version 18.x or later.
* **npm** or **pnpm**: For package installation and scripts execution.
* **Python virtual env (if using python helper scripts)**: Managed via `uv`.

### Dependency Setup
Run the following command to install dependencies:
```bash
npm install
```

If utilizing any Python-based tools or automation scripts in the project:
```bash
uv venv
source .venv/bin/activate
# or run commands directly via:
uv run <command>
```

### Development
Start the local development server:
```bash
npm run dev
```

### Build
Build the optimized production bundles:
```bash
npm run build
```

---

## Testing
All development on this project must follow **Test-Driven Development (TDD)**:
1. Write failing unit/integration tests first.
2. Implement the minimum production code required to make the tests pass.
3. Refactor and optimize only after the tests pass.

To run unit tests for the equation generation engine and localStorage validators:
```bash
npm run test
```

### End-to-End (E2E) Testing
For E2E simulation and user experience verification (specifically for accessibility options, custom touch keyboard layouts, and PWA service worker caching), Playwright is used as the browser simulator.

To run the E2E simulation test suite:
```bash
npm run test:e2e
```

---

## Deployment
This application is hosted on Cloudflare Pages.
* Commits pushed to the `main` branch automatically trigger the Cloudflare Pages build and deployment pipeline.
* Custom SSL, CDN caching, and edge routing are handled natively by Cloudflare.

---

## Usage Examples

### Custom Numeric Keyboard Input
The virtual custom keyboard limits user input buttons according to the current profile Stage:
* **Stage 1 (Infants)**: Only digits `0-9` and `Delete` are visible.
* **Stage 4 (5th/6th Class)**: Digits `0-9`, `Delete`, `-` (negative toggle), `.` (decimal point), and `R` (for remainder division) are enabled.
* **Stage 0 (Custom Mode)**: Enables all numeric modifiers (`0-9`, `Delete`, `-`, `.`, and `R`) to support custom ranges and decimals/negatives configuration options.
