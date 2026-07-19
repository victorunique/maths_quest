import { describe, it, expect } from 'vitest';
import { adjustOperandRange } from '../../src/math/engine/difficulty';

describe('Math Engine - adjustOperandRange (Adaptive Difficulty TDD)', () => {
  it('increases range on 3 consecutive correct answers', () => {
    // Starting with range multiplier 1.0, 3 consecutive correct -> should return a higher multiplier (e.g. 1.2)
    const current = 1.0;
    const updated = adjustOperandRange(current, 3, 0);
    expect(updated).toBeGreaterThan(current);
  });

  it('decreases range on 2 consecutive incorrect answers', () => {
    const current = 1.2;
    const updated = adjustOperandRange(current, 0, 2);
    expect(updated).toBeLessThan(current);
  });

  it('does not decrease range below minimum threshold (0.5)', () => {
    const current = 0.5;
    const updated = adjustOperandRange(current, 0, 2);
    expect(updated).toBe(0.5);
  });

  it('does not increase range above maximum threshold (2.5)', () => {
    const current = 2.5;
    const updated = adjustOperandRange(current, 3, 0);
    expect(updated).toBe(2.5);
  });

  it('maintains range if consecutive counts do not hit thresholds', () => {
    const current = 1.0;
    expect(adjustOperandRange(current, 2, 0)).toBe(1.0);
    expect(adjustOperandRange(current, 0, 1)).toBe(1.0);
  });
});
