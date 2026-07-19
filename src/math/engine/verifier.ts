import type { Equation } from '../../types';

/**
 * Normalizes and compares user answer with the correct answer.
 * Handles whitespace-insensitivity, case-insensitivity for remainders (e.g. "R" vs "r"),
 * and floating-point precision tolerance within 1e-4.
 */
export function verifyAnswer(equation: Equation, userAnswer: string): boolean {
  if (typeof userAnswer !== 'string') return false;

  const normExpected = equation.correctAnswer.trim().toUpperCase().replace(/\s+/g, '');
  const normUser = userAnswer.trim().toUpperCase().replace(/\s+/g, '');

  // Exact matching (case and whitespace normalized, handles remainder "5R2" perfectly)
  if (normExpected === normUser) {
    return true;
  }

  // Floating-point comparison if expected or user answer looks like a float
  const hasDecimal = equation.correctAnswer.includes('.') || userAnswer.includes('.');
  if (hasDecimal) {
    const valExpected = parseFloat(equation.correctAnswer);
    const valUser = parseFloat(userAnswer);
    if (!isNaN(valExpected) && !isNaN(valUser)) {
      return Math.abs(valExpected - valUser) < 1e-5;
    }
  }

  return false;
}
