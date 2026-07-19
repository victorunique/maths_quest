# Visual Guidelines

This document establishes the design philosophy, typography hierarchy, responsive grids, color token schemas, standardized component styles, and accessibility rules for **Maths Quest**.

---

## 1. Design Philosophy

### Brand Personality
* **Friendly & Encouraging**: The app should feel like a supportive companion, not a cold exam environment.
* **Calm & Focused**: Interfaces are clean and free of unnecessary gamified clutter, flashes, or aggressive animations that trigger distraction.
* **Empowering & Rewarding**: Milestones, stars, and unlocked customizations celebrate active mathematical achievement.

### Visual Tone
* **Illustrative & Playful**: Utilizes soft, rounded elements, vector shapes, pastel backgrounds, and clear emoji mascot guides.
* **Clear Hierarchy**: Math problems are always the visual focal point of the viewport.
* **Soft & Anti-Anxiety**: Warm color tones, rounded corners ($R \ge 16\text{px}$), and pastel backgrounds reduce cognitive load and math-related stress.

---

## 2. Color System

The application uses CSS Custom Variables to support real-time cosmetic theme loading. All themes must define the following base semantic tokens:

### Base Color Palette Tokens

```css
:root {
  /* Core Semantic Tokens */
  --bg-app: #F0F4F8;          /* Main application page background */
  --bg-surface: #FFFFFF;      /* Card and container surface backgrounds */
  --text-main: #2C3E50;       /* High-contrast body text */
  --text-muted: #5D6D7E;      /* Secondary description text */
  
  /* Brand Accents */
  --color-primary: #4A90E2;   /* Main button and header color */
  --color-secondary: #50E3C2; /* Success fill and progress highlights */
  --color-accent: #FFD166;    /* Combo markers and highlights */
  
  /* UI Feedback States (Strict Non-Aggressive Palette) */
  --color-correct: #4CAF50;   /* Muted Green: Correct answers */
  --color-incorrect: #E57373; /* Muted Coral Red: Incorrect entries (avoiding bright neon red) */
  --color-focus: #2196F3;     /* Keyboard navigation outline highlight */
  
  /* Visual Constants */
  --radius-lg: 20px;
  --radius-md: 12px;
  --shadow-sm: 0 4px 6px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 10px 20px rgba(0, 0, 0, 0.08);
}
```

### Cosmetic Themes Token Mapping

| CSS Token | Classic Theme | Space Theme | Forest Theme | Ocean Theme | Candy Theme | Castle Theme |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--bg-app` | `#F0F4F8` | `#0B0F19` | `#EDF2EE` | `#E8F1F5` | `#FFF3F8` | `#F4F2F7` |
| `--bg-surface` | `#FFFFFF` | `#161F30` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| `--text-main` | `#2C3E50` | `#E2E8F0` | `#1A2F1C` | `#1C3D5A` | `#4E2A3A` | `#332940` |
| `--color-primary` | `#4A90E2` | `#5C7CFA` | `#2E7D32` | `#0288D1` | `#EC4899` | `#7C3AED` |
| `--color-secondary`| `#50E3C2` | `#3BC9DB` | `#81C784` | `#4FC3F7` | `#F472B6` | `#A78BFA` |
| `--color-accent` | `#FFD166` | `#FCC419` | `#C0CA33` | `#FFA726` | `#FDE047` | `#F59E0B` |

---

## 3. Typography

To support children learning to read and pupils with dyslexia, typography must be highly legible and size-adjustable.

### Typography Hierarchy

* **Heading 1 (Screen Titles)**: `font-size: 2.0rem` ($32\text{px}$), `font-weight: 800` (Extra Bold). Used for titles, e.g., "Quest Complete".
* **Heading 2 (Section Headers)**: `font-size: 1.4rem` ($22\text{px}$), `font-weight: 700` (Bold). Used for container titles.
* **Equation Display**: `font-size: 4.0rem` ($64\text{px}$), `font-weight: 800` (Extra Bold). Main math equation display, centered with large spacing.
* **Body Text**: `font-size: 1.1rem` ($18\text{px}$), `font-weight: 400` (Regular). Standard descriptions and settings options.
* **Captions / Small**: `font-size: 0.9rem` ($14\text{px}$), `font-weight: 500` (Medium). Multiplier info, date listings, or small details.

### Spacing and Line Heights
* Headings: Line height `1.2`.
* Body text: Line height `1.6` to increase readability.
* Dyslexia option: Letter-spacing increased by `0.15em`, word-spacing by `0.3em`, using OpenDyslexic or Verdana font.

---

## 4. Layout Principles

### Spacing System
* Utilizes a strict **8px grid spacing system**:
  * `$8\text{px}$` (xs) - Element interior padding.
  * `$16\text{px}$` (sm) - Component list item gaps.
  * `$24\text{px}$` (md) - Screen padding margins.
  * `$48\text{px}$` (lg) - Section boundaries and screen headers.

### Grid & Alignment
* Main layout: A centered column container with `max-width: 800px` to maintain consistent visual tracking on wide tablet screens.
* Text: Left-aligned for text content; center-aligned for arithmetic cards, inputs, and buttons.

### Responsive Rules
* **Breakpoints**:
  * Mobile: $< 600\text{px}$ (1-column layouts, full-bleed padding).
  * Tablet/iPad (Target Platform): $600\text{px} \text{ to } 1024\text{px}$ (padded container, grid splits for dashboards/selectors).
  * Desktop: $> 1024\text{px}$ (centered max-width container, margins active).

---

## 5. Component Standardization

### Buttons
* **Primary Buttons**: Sized pill-shapes (`border-radius: 50px`). Background `--color-primary`, bold white text. Height: `$48\text{px}$` minimum.
* **Secondary Buttons**: Used for gameplay navigation (Next/Prev). Height: `$44\text{px}$`. Rounded corners (`border-radius: 12px`).
* **Tap State**: Active presses trigger a `$4\text{px}$` downward shift (`transform: translateY(4px)`) and drop shadow collapse to simulate a tactile physical button click.

### Custom Keyboard Keys
* Physical target: Minimum size `$60\text{px} \times 60\text{px}$`.
* Clear font: Digits sized `1.8rem`.
* Visual spacing: `$10\text{px}$` margin bounds to prevent accidental overlapping taps on touchscreen tablets.

### Cards
* White/Surface background, rounded corners (`border-radius: 20px`), subtle drop shadow (`box-shadow: var(--shadow-sm)`).
* Unlocked items highlight with a border thickness of `$3\text{px}` using `--color-primary`.

### Modals / Dialogs
* Full-screen blur overlay (`backdrop-filter: blur(8px)`), with a centered dialog card (`max-width: 320px` to prevent stretching).
* Action choices placed side-by-side with clear distinction (e.g. outline Cancel vs solid red/blue Confirm).

---

## 6. Accessibility (WCAG 2.2 AA Compliance)

Maths Quest is committed to providing an inclusive practicing tool for all pupils.

### Touch Targets
* **Physical Touch Minimum**: All interactive elements (buttons, toggles, keys, profiles) must occupy at least `$44\text{px} \times 44\text{px}$` ($9.3\text{mm} \times 9.3\text{mm}$ on standard tablets) of screen surface.
* **Touch Spacing**: Buttons must maintain at least `$8\text{px}$` separation boundary margins.

### Contrast Rules
* Standard text must meet WCAG AA criteria of **4.5:1** contrast ratio against backgrounds.
* Large headers must meet **3.0:1** contrast ratio.
* Active outlines must show clear focus states with a contrast ratio of **4.5:1**.

### Keyboard & Screen Reader Navigation
* **Focus States**: High-contrast, thick blue outline indicator (`outline: 3px solid var(--color-focus); outline-offset: 2px`) is visible on elements active under Tab navigation.
* **Semantic HTML**: Buttons must use `<button>`, inputs must use proper labels or `aria-label` tags. Custom numeric keys must use `role="button"` and `aria-label="Input digit X"`.
* **Alt Texts**: Image avatars and mascots must contain descriptive `alt` strings (e.g. `alt="Happy Owl Mascot celebrating your score"`).

### Special Accessibility Options
* **Cream Pastel Theme**:
  * Set via global settings class `.theme-cream`. Overwrites base variables:
    ```css
    .theme-cream {
      --bg-app: #F4F1EA;       /* Warm cream background to reduce eye fatigue */
      --bg-surface: #FCFAF5;
      --text-main: #332B1C;
    }
    ```
* **Reduced Motion**:
  * Disable all CSS transitions, scale effects, particle bursts, and animations when `.reduced-motion` class is active on `<body>`.
