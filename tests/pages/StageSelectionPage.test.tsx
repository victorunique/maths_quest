import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { HashRouter } from 'react-router-dom';
import { StageSelectionPage } from '../../src/pages/StageSelectionPage';
import { SettingsProvider } from '../../src/context/SettingsContext';
import { GameplayProvider } from '../../src/context/GameplayContext';
import { ProfileProvider } from '../../src/context/ProfileContext';

describe('StageSelectionPage Custom Mode inputs (TDD)', () => {
  it('should render Min Value and Max Value inputs with w-full class in Custom Mode config', async () => {
    render(
      <SettingsProvider>
        <ProfileProvider>
          <GameplayProvider>
            <HashRouter>
              <StageSelectionPage />
            </HashRouter>
          </GameplayProvider>
        </ProfileProvider>
      </SettingsProvider>
    );

    // Click on the Custom Mode stage card
    // The Custom Mode card has title "Custom Setup" or "Custom Mode"
    const customCard = screen.getByRole('button', { name: /Custom Mode/i });
    act(() => {
      customCard.click();
    });

    // Check that Min Value and Max Value labels/inputs are displayed
    const minValLabel = screen.getByText('Min Value');
    const maxValLabel = screen.getByText('Max Value');
    expect(minValLabel).toBeDefined();
    expect(maxValLabel).toBeDefined();

    // Query number inputs
    const inputs = screen.getAllByRole('spinbutton'); // type="number" has role spinbutton
    expect(inputs).toHaveLength(2);

    const [minInput, maxInput] = inputs;
    
    // Check that they both contain the 'w-full' class
    expect(Array.from(minInput.classList)).toContain('w-full');
    expect(Array.from(maxInput.classList)).toContain('w-full');
  });

  it('should render Min Value and Max Value container with responsive flex-col and sm:flex-row classes', () => {
    render(
      <SettingsProvider>
        <ProfileProvider>
          <GameplayProvider>
            <HashRouter>
              <StageSelectionPage />
            </HashRouter>
          </GameplayProvider>
        </ProfileProvider>
      </SettingsProvider>
    );

    // Click on the Custom Mode stage card
    const customCard = screen.getByRole('button', { name: /Custom Mode/i });
    act(() => {
      customCard.click();
    });

    const inputs = screen.getAllByRole('spinbutton');
    const minInput = inputs[0];
    const parentContainer = minInput.parentElement?.parentElement;
    expect(parentContainer).not.toBeNull();
    
    const classList = Array.from(parentContainer!.classList);
    expect(classList).toContain('flex-col');
    expect(classList).toContain('sm:flex-row');
  });
});
