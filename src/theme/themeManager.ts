import { THEMES } from '../constants/themes';
import type { AppSettings } from '../types';

/**
 * Apply selected theme key to the document :root element by overwriting CSS custom properties.
 */
export function applyTheme(themeKey: string) {
  const theme = THEMES[themeKey] || THEMES.classic;
  const root = document.documentElement;
  
  Object.entries(theme).forEach(([property, value]) => {
    root.style.setProperty(property, value);
  });
}

/**
 * Apply accessibility switches to document.body.
 */
export function applyAccessibility(accessibility: AppSettings['accessibility']) {
  const body = document.body;

  // Cream background override
  if (accessibility.creamBackground) {
    body.classList.add('theme-cream');
  } else {
    body.classList.remove('theme-cream');
  }

  // High contrast override
  if (accessibility.highContrast) {
    body.classList.add('theme-high-contrast');
  } else {
    body.classList.remove('theme-high-contrast');
  }

  // Dyslexia friendly font override
  if (accessibility.dyslexiaFont) {
    body.classList.add('font-dyslexic');
  } else {
    body.classList.remove('font-dyslexic');
  }

  // Reduced motion override
  if (accessibility.reducedMotion) {
    body.classList.add('reduced-motion');
  } else {
    body.classList.remove('reduced-motion');
  }
}
