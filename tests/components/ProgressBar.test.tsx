import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProgressBar } from '../../src/components/ProgressBar';

describe('ProgressBar Component Styles (TDD)', () => {
  it('should render progress buttons with min-w-0 and min-h-0 override classes', () => {
    const userAnswers = {};
    const correctMap = {};
    
    render(
      <ProgressBar
        total={5}
        currentIndex={0}
        userAnswers={userAnswers}
        correctAnswersMap={correctMap}
      />
    );

    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(5);
    
    // Check that every button has min-w-0 and min-h-0 classes
    buttons.forEach((button) => {
      const classList = Array.from(button.classList);
      expect(classList).toContain('min-w-0');
      expect(classList).toContain('min-h-0');
    });
  });

  it('should render the progress bar container with flex-wrap and justify-center responsive classes', () => {
    const { container } = render(
      <ProgressBar
        total={5}
        currentIndex={0}
        userAnswers={{}}
        correctAnswersMap={{}}
      />
    );
    const containerDiv = container.firstChild as HTMLElement;
    expect(containerDiv.className).toContain('flex-wrap');
    expect(containerDiv.className).toContain('justify-center');
  });
});
