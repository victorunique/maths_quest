/**
 * Adjusts the operand difficulty multiplier based on consecutive performance.
 * - 3 consecutive correct -> increase difficulty by 0.2
 * - 2 consecutive incorrect -> decrease difficulty by 0.2
 * - Bounds multiplier in [0.5, 2.5]
 */
export function adjustOperandRange(
  currentMultiplier: number,
  consecutiveCorrect: number,
  consecutiveIncorrect: number
): number {
  let multiplier = currentMultiplier;

  if (consecutiveCorrect >= 3) {
    multiplier += 0.2;
  } else if (consecutiveIncorrect >= 2) {
    multiplier -= 0.2;
  }

  // Bound to [0.5, 2.5]
  multiplier = Math.max(0.5, Math.min(2.5, multiplier));

  // Round to avoid floating point bugs (e.g. 1.2000000000000002)
  return Math.round(multiplier * 10) / 10;
}
