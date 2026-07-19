# Irish Primary Maths Practice (Maths Quest) - Constraints

This document details the architectural, technical, platform, and performance boundaries within which the application must be designed, built, and deployed.

## Technology Constraints
- **Framework**: React.
- **Language**: TypeScript.
- **Build Tool**: Vite.
- **Styling**: Tailwind CSS.
- **Theme System**: CSS Variables (Custom Properties) to allow dynamic loading of cosmetic themes without requiring page reloads or runtime style injections.

## Platform Constraints
- **Target Platform**: Web application with full Progressive Web App (PWA) support.
- **PWA Requirements**:
  - Support offline caching of assets and application shell.
  - "Install to Home Screen" support.
  - Web App Manifest configuration.
  - Service worker implementation for offline capability.
  - Branded Splash Screen and application icons.
- **Device Support**: Mobile-first design focusing heavily on iPad/tablet touch targets, while maintaining a fully responsive layout for desktop and phone screens.
- **Input System**: User input for equations must be processed exclusively through a custom touch-optimized virtual numeric keyboard to bypass standard OS keyboards. Low-grade profiles must hide advanced options (decimals, negative signs, remainders).

## Storage & Data Constraints
- **Architecture**: Zero backend server, zero API services, and zero remote databases.
- **Storage System**: All profile, settings, shop progress, and session histories must be saved exclusively in the browser's `LocalStorage`.
- **LocalStorage Key Structure**:
  - `maths_app_profiles`: General list of available profiles.
  - `maths_app_history_<profileId>`: Session histories per profile.
  - `maths_app_settings`: Global application settings.
  - `maths_app_shop`: Star shop unlocked cosmetic items.
  - `maths_app_statistics`: Aggregate dashboard data.
- **Data Export & Import**:
  - Must provide a backup mechanism that compiles all local storage state into a downloadable JSON file.
  - Must support data restoration by uploading a JSON backup file.
  - Schema validation must be executed on import prior to updating local storage.

## Deployment Constraints
- **Hosting Provider**: Cloudflare Pages.
- **Deployment Process**: GitHub integration with automated CI/CD pipelines deploying directly on git push events.
- **Infrastructure Characteristics**: Static frontend hosting, global CDN caching, and automated SSL/HTTPS.

## Performance Constraints
- **First Load**: Must load in less than 2 seconds under standard network conditions.
- **Lighthouse Scores**: Performance, accessibility, best practices, and SEO scores must exceed 95.
- **Core Web Vitals**: LCP, FID (or INP), and CLS must meet Google's "Good" thresholds.
- **Optimization Strategy**: Keep the initial bundle size as small as possible. Implement lazy loading for pages and components, and apply code splitting.

## Accessibility Requirements (WCAG 2.2 AA)
The application must adhere to WCAG 2.2 AA accessibility standards, implementing:
- Adjustable/large text support.
- High-contrast visual options.
- Dyslexia-friendly font selection.
- Reduced motion toggle to disable screen transitions.
- Native keyboard navigation compatibility.
- Screen reader accessibility (semantic HTML, appropriate ARIA attributes).

## Development Methodology
- **Test-Driven Development (TDD)**: All development must strictly follow Test-Driven Development (TDD). Write failing unit tests first, implement the minimum production code required to make tests pass, and refactor only after all tests pass. No production code should be written without a corresponding test.
- **E2E & User Experience Simulation**: Since this is a web application with focus on custom keyboards, accessibility, and offline PWA behavior, Playwright (or a similar browser simulator) must be used to perform automated End-to-End (E2E) testing. This ensures that the final user experience and interactions align exactly with the design requirements.

## Folder Structure Constraints
The project's source directory structure must strictly conform to the following schema:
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

## Explicit Non-Goals
- No backend server or serverless functions (e.g. AWS Lambda, Cloudflare Workers).
- No relational or non-relational database services.
- No user account creation, authentication, or login systems.
- No cloud synchronization (such as iCloud, Google Drive sync, or custom cloud storage).
- No online leaderboards or multiplayer matchmaking.
- No external AI tutoring APIs or LLM integrations.
- No voice control, handwriting recognition, or canvas-based drawing input.
- No monetization mechanisms (no ads, no in-app purchases).
