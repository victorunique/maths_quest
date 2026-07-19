/**
 * Calculates the stars earned for a single answered question.
 * - Correct on first attempt: 1.0 star
 * - Correct on subsequent attempts: 0.5 stars
 * - Incorrect: 0.0 stars
 * - Combo multipliers (consecutive correct answers):
 *   - 5-9: 1.5x stars
 *   - 10-14: 2.0x stars
 *   - 15+: 2.5x stars
 */
export function calculateQuestionStars(
  attempts: number,
  isCorrect: boolean,
  comboCount: number
): number {
  if (!isCorrect) {
    return 0.0;
  }

  const baseStars = attempts === 1 ? 1.0 : 0.5;
  let multiplier = 1.0;

  if (comboCount >= 15) {
    multiplier = 2.5;
  } else if (comboCount >= 10) {
    multiplier = 2.0;
  } else if (comboCount >= 5) {
    multiplier = 1.5;
  }

  return baseStars * multiplier;
}
