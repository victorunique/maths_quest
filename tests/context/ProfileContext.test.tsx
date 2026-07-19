import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { ProfileProvider, useProfile } from '../../src/context/ProfileContext';

function TestProfileComponent() {
  const { profiles, activeProfile, createProfile, selectProfile, deleteProfile, addStars } = useProfile();
  return (
    <div>
      <span data-testid="count">{profiles.length}</span>
      <span data-testid="active">{activeProfile ? activeProfile.nickname : 'None'}</span>
      <span data-testid="stars">{activeProfile ? activeProfile.stars : 0}</span>
      
      <button 
        data-testid="btn-create" 
        onClick={() => createProfile('Fiona', 'owl', 'classic')}
      >
        Create Fiona
      </button>
      
      <button 
        data-testid="btn-select" 
        onClick={() => profiles.length > 0 && selectProfile(profiles[0].id)}
      >
        Select First
      </button>

      <button
        data-testid="btn-stars"
        onClick={() => addStars(50)}
      >
        Add 50 Stars
      </button>

      <button
        data-testid="btn-delete"
        onClick={() => activeProfile && deleteProfile(activeProfile.id)}
      >
        Delete Active
      </button>
    </div>
  );
}

describe('ProfileContext (TDD)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('handles profile lifecycle (create, select, delete, star balance)', () => {
    render(
      <ProfileProvider>
        <TestProfileComponent />
      </ProfileProvider>
    );

    expect(screen.getByTestId('count').textContent).toBe('0');
    expect(screen.getByTestId('active').textContent).toBe('None');

    // 1. Create Profile
    act(() => {
      screen.getByTestId('btn-create').click();
    });
    expect(screen.getByTestId('count').textContent).toBe('1');

    // 2. Select Profile
    act(() => {
      screen.getByTestId('btn-select').click();
    });
    expect(screen.getByTestId('active').textContent).toBe('Fiona');
    expect(screen.getByTestId('stars').textContent).toBe('0');

    // 3. Add Stars
    act(() => {
      screen.getByTestId('btn-stars').click();
    });
    expect(screen.getByTestId('stars').textContent).toBe('50');

    // 4. Delete Profile
    act(() => {
      screen.getByTestId('btn-delete').click();
    });
    expect(screen.getByTestId('count').textContent).toBe('0');
    expect(screen.getByTestId('active').textContent).toBe('None');
  });
});
