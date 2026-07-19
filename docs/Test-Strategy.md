# Test Strategy - Maths Quest

This document defines the high-level testing strategy, methodology, levels, and quality gates for the **Maths Quest** client-side web application. It aligns with the TDD methodology and client-only specifications.

---

## 1. Test Levels

Testing is divided into four distinct levels to verify the application from individual units to complete user journeys.

| Test Level | Objective | Execution | Scope / Targets |
| :--- | :--- | :--- | :--- |
| **Unit Testing** | Verify the correctness of stateless, pure modules and utility functions in isolation. | Automated (Vitest/Jest) | Math generator logic, arithmetic operations validation, exponent expansion, Zod schema definitions, CSS-to-theme maps, utility helpers. |
| **Integration Testing** | Validate module interactions, state management lifecycle, and data persistence boundaries. | Automated (Vitest + React Testing Library) | React Contexts (`ProfileContext`, `GameplayContext`, `SettingsContext`), custom hooks interaction, Zod schema validations, LocalStorage read/write operations, backup serialize/deserialize workflows. |
| **System Testing** | Verify high-level UI component presentation, responsive behavior, accessibility guidelines compliance, and offline availability. | Automated & Manual | Touch target sizes ($44 \times 44\text{ CSS px}$), custom layout swatches, custom virtual keyboard renderings per stage, cream background display, typography scaling, PWA service worker asset caching. |
| **End-to-End (E2E) Testing** | Simulate complete multi-step user scenarios and transitions across views to verify real-world usage. | Automated (Playwright) | Multi-profile creation, gameplay execution loop (Focus and Blitz), shop purchase flow, backup import/export utility, wrong question book retries. |

---

## 2. Coverage Model & Risk Prioritisation

### 2.1. Feature Coverage Mapping (to PRD)
All features defined in `docs/PRD.md` are mapped to target test scopes:
- **Multi-Profile Management (PR-1.1 - PR-1.3)** $\rightarrow$ Tested in Integration (Context state) and E2E (UI flows).
- **Curriculum Arithmetic Engine (PR-2.1 - PR-2.3)** $\rightarrow$ Tested extensively in Unit (Math Engine constraints).
- **Custom Virtual Keyboard Input (PR-3.1 - PR-3.3)** $\rightarrow$ Tested in System (custom keys display) and E2E (touch inputs).
- **Gameplay Modes (PR-4.1 - PR-4.4)** $\rightarrow$ Tested in Integration (Gameplay Context) and E2E (Focus vs Blitz).
- **Interactive Hint Engine (PR-5.1 - PR-5.2)** $\rightarrow$ Tested in Unit (scaffolding output) and E2E (hint modal display).
- **Adaptive Difficulty (PR-6.1 - PR-6.3)** $\rightarrow$ Tested in Unit (difficulty adjustments) and Integration.
- **Gamification & Star Shop (PR-7.1 - PR-7.3)** $\rightarrow$ Tested in Integration (purchase validation) and E2E.
- **Personal Progress & Statistics (PR-8.1 - PR-8.2)** $\rightarrow$ Tested in Unit (stats aggregator) and System (heatmap rendering).
- **Wrong Question Book (PR-9.1 - PR-9.3)** $\rightarrow$ Tested in Integration (log/purge logic) and E2E (retrying questions).
- **Gaelscoileanna Language Toggle (PR-10.1 - PR-10.3)** $\rightarrow$ Tested in System (translation text swap) and E2E.
- **Backup & Restore (PR-11.1 - PR-11.2)** $\rightarrow$ Tested in Integration (Zod validation) and E2E (import schema).

### 2.2. Risk-Based Prioritisation

Testing resources and coverage density are allocated based on business-critical risk profiles:

* **CRITICAL RISK (Business Blockers)**:
  - *Data Integrity*: Overwriting/restoring LocalStorage via JSON backup without corrupting profile states.
  - *Star Shop Unlocks*: Stars deduction and item ownership validation to prevent cheating or negative balances.
  - *Curriculum Correctness*: Ensuring generated equations are mathematically solvable, contain no divisions by zero, and produce the exact expected answer.
* **HIGH RISK (Severe Usability/Functional Impact)**:
  - *Custom Virtual Keyboard*: Input processing on tablets without triggering browser OS zoom or default device keyboards.
  - *Offline Caching*: PWA launch and complete offline gameplay capabilities when network is absent.
  - *Streak Logic (BR-1)*: System timezone verification to ensure daily streaks increment only once per calendar day.
* **MEDIUM RISK (Functional/Minor Usability Impact)**:
  - *Hint Scaffolding*: Automatic activation of visual aids after exactly 2 consecutive incorrect answers.
  - *Adaptive Difficulty*: Automatic scaling of operands up/down based on performance within a single Focus session.
  - *Dyslexia Font & Theme*: Instant rendering changes when accessibility switches are toggled.
* **LOW RISK (Visual/Non-Functional Impact)**:
  - *Mascot Celebrations*: Owl animation behaviors and bubble texts.
  - *Heatmap Grids*: Background tile color depth changes based on 30-day solve history.

---

## 3. Automation & Regression Strategy

### 3.1. Automation Boundaries
- **Automated (90% target)**:
  - Core arithmetic equations generator (100% unit test coverage).
  - Schema validations (Zod backup files validations).
  - Custom React Hooks (`useGameplay`, `useProfile`, `useSettings`).
  - Screen transition sequences and UI inputs simulation (Playwright E2E).
- **Manual (10% target)**:
  - Physical touch targets responsiveness testing on actual iPads.
  - Verification of cream background display and dyslexia-font readability by human testers.
  - Verification of screen reader compatibility with VoiceOver/NVDA.

### 3.2. Regression Strategy
- Automated unit and integration tests run on every PR via GitHub Actions.
- E2E Playwright tests run before any deployment to the CDN (Cloudflare Pages).
- Any bug reported in production must be reproduced with a failing test case before code changes (aligning with TDD).

### 3.3. TDD Alignment Guidance for Coding Agents
1. Before implementing any math engine or database change, write tests in `tests/math.test.ts` or `tests/storage.test.ts` to assert the expected inputs and outputs.
2. Ensure the test fails first.
3. Write the minimum code in `src/math/` or `src/storage/` to make the test pass.
4. Refactor the implementation, maintaining green tests throughout.

---

## 4. Quality Gates

Testing phases must pass strict quality thresholds before progressing.

```mermaid
graph LR
  UnitTests["Unit Tests (Green)"] --> IntegrationTests["Integration Tests (Green)"]
  IntegrationTests --> SystemE2E["E2E & Accessibility Check"]
  SystemE2E --> ReleaseReady["Release Approval"]
```

### 4.1. Entry/Exit Criteria
* **Unit Testing Gate**:
  - *Entry*: Code builds without TypeScript compile errors.
  - *Exit*: 100% test pass rate on all stateless modules.
* **Integration/System Testing Gate**:
  - *Entry*: Unit tests pass.
  - *Exit*: All context lifecycle hooks validated; LocalStorage writes are verified with Zod schemas.
* **E2E/PWA Testing Gate**:
  - *Entry*: Integration tests pass.
  - *Exit*: Playwright test suite passes; service worker caches all static assets correctly.

### 4.2. Release Readiness Conditions
1. **Lighthouse Scores**: Performance, Accessibility, Best Practices, and SEO scores must be **95+** (target 100).
2. **Offline Verification**: Application successfully boots and operates with zero network requests.
3. **No Console Errors**: Zero JavaScript runtime errors in the browser console during test sessions.
4. **Validation Proof**: JSON backup verification handles corrupt files gracefully without modifying the existing LocalStorage.
