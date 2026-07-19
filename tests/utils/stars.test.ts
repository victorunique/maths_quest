import { describe, it, expect } from 'vitest';
import { calculateQuestionStars } from '../../src/utils/stars';

describe('Star Reward Utility (TDD)', () => {
  it('awards 1.0 stars for first-attempt correct answers with no combo multiplier', () => {
    // attempts = 1, isCorrect = true, comboCount = 0
    expect(calculateQuestionStars(1, true, 0)).toBe(1.0);
    expect(calculateQuestionStars(1, true, 4)).toBe(1.0);
  });

  it('awards 0.5 stars for correct answers on subsequent attempts with no combo multiplier', () => {
    // attempts = 2, isCorrect = true, comboCount = 3
    expect(calculateQuestionStars(2, true, 3)).toBe(0.5);
    expect(calculateQuestionStars(3, true, 0)).toBe(0.5);
  });

  it('awards 0.0 stars for incorrect answers', () => {
    expect(calculateQuestionStars(1, false, 0)).toBe(0.0);
    expect(calculateQuestionStars(2, false, 5)).toBe(0.0);
  });

  it('applies 1.5x multiplier for combos between 5 and 9', () => {
    // first attempt: 1.0 * 1.5 = 1.5
    expect(calculateQuestionStars(1, true, 5)).toBe(1.5);
    expect(calculateQuestionStars(1, true, 9)).toBe(1.5);
    // subsequent attempt: 0.5 * 1.5 = 0.75
    expect(calculateQuestionStars(2, true, 5)).toBe(0.75);
  });

  it('applies 2.0x multiplier for combos between 10 and 14', () => {
    // first attempt: 1.0 * 2.0 = 2.0
    expect(calculateQuestionStars(1, true, 10)).toBe(2.0);
    expect(calculateQuestionStars(1, true, 14)).toBe(2.0);
  });

  it('applies 2.5x multiplier for combos 15 and above', () => {
    // first attempt: 1.0 * 2.5 = 2.5
    expect(calculateQuestionStars(1, true, 15)).toBe(2.5);
    expect(calculateQuestionStars(1, true, 100)).toBe(2.5);
  });
});
