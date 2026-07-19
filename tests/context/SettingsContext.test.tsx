import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { SettingsProvider, useSettings } from '../../src/context/SettingsContext';

// Helper component to test useSettings hook
function TestSettingsComponent() {
  const { settings, toggleLanguage, setAccessibilityOption } = useSettings();
  return (
    <div>
      <span data-testid="lang">{settings.language}</span>
      <span data-testid="dyslexia">{settings.accessibility.dyslexiaFont.toString()}</span>
      <button data-testid="btn-lang" onClick={toggleLanguage}>Toggle Lang</button>
      <button 
        data-testid="btn-dys" 
        onClick={() => setAccessibilityOption('dyslexiaFont', true)}
      >
        Set Dyslexia
      </button>
    </div>
  );
}

describe('SettingsContext (TDD)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('provides default settings and updates them correctly', () => {
    render(
      <SettingsProvider>
        <TestSettingsComponent />
      </SettingsProvider>
    );

    expect(screen.getByTestId('lang').textContent).toBe('en');
    expect(screen.getByTestId('dyslexia').textContent).toBe('false');

    // 1. Toggle language
    act(() => {
      screen.getByTestId('btn-lang').click();
    });
    expect(screen.getByTestId('lang').textContent).toBe('ga');

    // 2. Set dyslexia font
    act(() => {
      screen.getByTestId('btn-dys').click();
    });
    expect(screen.getByTestId('dyslexia').textContent).toBe('true');
  });
});
