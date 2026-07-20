import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HashRouter } from 'react-router-dom';
import { GameplayPage } from '../../src/pages/GameplayPage';
import { SettingsProvider } from '../../src/context/SettingsContext';
import * as GameplayContextModule from '../../src/context/GameplayContext';

// Mock the useGameplay hook
vi.mock('../../src/context/GameplayContext', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../src/context/GameplayContext')>();
  return {
    ...actual,
    useGameplay: vi.fn(),
  };
});

describe('GameplayPage Submit Button in Blitz Mode (TDD)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render the submit button when in Blitz Mode', () => {
    // Mock the hook values for Blitz Mode
    vi.mocked(GameplayContextModule.useGameplay).mockReturnValue({
      sessionActive: true,
      gameMode: 'blitz',
      activeStage: 1,
      questions: [
        { id: '1', expression: '4 + 3', latexExpression: '4 + 3', correctAnswer: '7', operands: [4, 3], operator: 'addition' }
      ],
      currentIndex: 0,
      currentAttempts: 0,
      userAnswers: {},
      comboCount: 0,
      timerSeconds: 60,
      countdownSeconds: 0,
      isPaused: false,
      starsEarned: 0,
      submitAnswer: vi.fn(),
      nextQuestion: vi.fn(),
      previousQuestion: vi.fn(),
      pauseSession: vi.fn(),
      resumeSession: vi.fn(),
      terminateSession: vi.fn(),
      completeSessionEarly: vi.fn(),
    });

    render(
      <SettingsProvider>
        <HashRouter>
          <GameplayPage />
        </HashRouter>
      </SettingsProvider>
    );

    // Check that the submit button is present
    const submitButton = screen.queryByRole('button', { name: /Submit/i }) || screen.queryByText(/Submit/i);
    expect(submitButton).not.toBeNull();
    expect(submitButton).toBeDefined();
  });
});
