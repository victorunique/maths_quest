import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { GameplayProvider, useGameplay } from '../../src/context/GameplayContext';
import { ProfileProvider } from '../../src/context/ProfileContext';

import { useProfile } from '../../src/context/ProfileContext';

function TestGameplayComponent() {
  const { 
    sessionActive, 
    questions, 
    currentIndex, 
    score, 
    comboCount, 
    activeStage,
    startSession, 
    submitAnswer,
    nextQuestion
  } = useGameplay();

  const {
    profiles,
    activeProfile,
    createProfile,
    selectProfile
  } = useProfile();

  return (
    <div>
      <span data-testid="active">{sessionActive.toString()}</span>
      <span data-testid="q-count">{questions.length}</span>
      <span data-testid="index">{currentIndex}</span>
      <span data-testid="score">{score}</span>
      <span data-testid="combo">{comboCount}</span>
      <span data-testid="stage">{activeStage !== null ? activeStage.toString() : 'null'}</span>
      <span data-testid="active-profile">{activeProfile ? activeProfile.nickname : 'None'}</span>

      <button 
        data-testid="btn-start" 
        onClick={() => startSession('focus', 2)}
      >
        Start Focus 2
      </button>

      <button 
        data-testid="btn-start-custom" 
        onClick={() => startSession('focus', 0, {
          operators: ['addition'],
          minOperandValue: 1,
          maxOperandValue: 10,
          allowNegatives: false,
          allowDecimals: true,
          allowRemainders: false,
          allowIndices: false,
          difficulty: 'normal'
        })}
      >
        Start Custom
      </button>

      <button 
        data-testid="btn-setup-profile" 
        onClick={() => {
          createProfile('Fiona', 'owl', 'classic');
        }}
      >
        Setup Profile
      </button>

      <button 
        data-testid="btn-select-profile" 
        onClick={() => {
          if (profiles.length > 0) {
            selectProfile(profiles[0].id);
          }
        }}
      >
        Select Profile
      </button>

      <button
        data-testid="btn-submit-correct"
        onClick={() => {
          if (questions.length > 0) {
            submitAnswer(questions[currentIndex].correctAnswer);
          }
        }}
      >
        Submit Correct
      </button>

      <button
        data-testid="btn-submit-wrong"
        onClick={() => submitAnswer('wrong-ans')}
      >
        Submit Wrong
      </button>

      <button
        data-testid="btn-next"
        onClick={nextQuestion}
      >
        Next Q
      </button>
    </div>
  );
}

describe('GameplayContext (TDD)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('handles gameplay session loop, score, and combo counters', () => {
    render(
      <ProfileProvider>
        <GameplayProvider>
          <TestGameplayComponent />
        </GameplayProvider>
      </ProfileProvider>
    );

    expect(screen.getByTestId('active').textContent).toBe('false');

    // 1. Start Focus session
    act(() => {
      screen.getByTestId('btn-start').click();
    });
    expect(screen.getByTestId('active').textContent).toBe('true');
    expect(screen.getByTestId('q-count').textContent).toBe('10');
    expect(screen.getByTestId('index').textContent).toBe('0');
    expect(screen.getByTestId('score').textContent).toBe('0');

    // 2. Submit correct answer
    act(() => {
      screen.getByTestId('btn-submit-correct').click();
    });
    expect(screen.getByTestId('score').textContent).toBe('1');
    expect(screen.getByTestId('combo').textContent).toBe('1');

    // 3. Go to next question
    act(() => {
      screen.getByTestId('btn-next').click();
    });
    expect(screen.getByTestId('index').textContent).toBe('1');

    // 4. Submit wrong answer
    act(() => {
      screen.getByTestId('btn-submit-wrong').click();
    });
    // Score remains 1, combo resets to 0
    expect(screen.getByTestId('score').textContent).toBe('1');
    expect(screen.getByTestId('combo').textContent).toBe('0');
  });

  it('ITC-GAMEPLAY-STAGE-0: starting Custom Mode (Stage 0) preserves stage 0 without falling back to 1', () => {
    render(
      <ProfileProvider>
        <GameplayProvider>
          <TestGameplayComponent />
        </GameplayProvider>
      </ProfileProvider>
    );

    expect(screen.getByTestId('stage').textContent).toBe('null');

    // Create and select profile
    act(() => {
      screen.getByTestId('btn-setup-profile').click();
    });
    act(() => {
      screen.getByTestId('btn-select-profile').click();
    });
    expect(screen.getByTestId('active-profile').textContent).toBe('Fiona');

    // Start Custom Mode (Stage 0)
    act(() => {
      screen.getByTestId('btn-start-custom').click();
    });
    // activeStage should be 0, NOT 1
    expect(screen.getByTestId('stage').textContent).toBe('0');

    // Submit wrong answer
    act(() => {
      screen.getByTestId('btn-submit-wrong').click();
    });

    // Check saved wrong question in localStorage has stage 0, not stage 1
    const activeProfileId = localStorage.getItem('maths_app_profiles') 
      ? JSON.parse(localStorage.getItem('maths_app_profiles')!)[0].id 
      : '';
    expect(activeProfileId).not.toBe('');

    const historyData = JSON.parse(localStorage.getItem(`maths_app_history_${activeProfileId}`) || '{}');
    expect(historyData.wrongQuestions).toBeDefined();
    expect(historyData.wrongQuestions.length).toBeGreaterThan(0);
    // The stage of the wrong question must be 0
    expect(historyData.wrongQuestions[0].stage).toBe(0);
  });
});
