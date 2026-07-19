import { describe, it, expect } from 'vitest';
import { generateEquation } from '../../src/math/engine/generator';
import { verifyAnswer } from '../../src/math/engine/verifier';
import { Equation } from '../../src/types';

describe('Math Engine - generateEquation (TDD)', () => {
  it('ITC-MATH-GEN-01: Stage 1 addition bounds and structure', () => {
    for (let i = 0; i < 100; i++) {
      const eq = generateEquation(1, ['addition']);
      expect(eq.id).toBeDefined();
      expect(typeof eq.id).toBe('string');
      expect(eq.operator).toBe('addition');
      expect(eq.operands.length).toBe(2);
      
      const [a, b] = eq.operands;
      expect(a).toBeGreaterThanOrEqual(0);
      expect(a).toBeLessThanOrEqual(10);
      expect(b).toBeGreaterThanOrEqual(0);
      expect(b).toBeLessThanOrEqual(10);
      
      // No carry rule for Stage 1 addition:
      // a + b <= 10.
      expect(a + b).toBeLessThanOrEqual(10);
      expect(eq.correctAnswer).toBe((a + b).toString());
    }
  });

  it('Stage 1 subtraction bounds and structure (no borrowing)', () => {
    for (let i = 0; i < 100; i++) {
      const eq = generateEquation(1, ['subtraction']);
      expect(eq.operator).toBe('subtraction');
      const [a, b] = eq.operands;
      expect(a).toBeGreaterThanOrEqual(0);
      expect(a).toBeLessThanOrEqual(10);
      expect(b).toBeGreaterThanOrEqual(0);
      expect(b).toBeLessThanOrEqual(a); // No negative results
      
      // No borrow rule for Stage 1 subtraction:
      // if A is 10, B must be 0 or 10.
      if (a === 10) {
        expect([0, 10]).toContain(b);
      } else {
        expect(a % 10).toBeGreaterThanOrEqual(b % 10);
      }
      expect(eq.correctAnswer).toBe((a - b).toString());
    }
  });

  it('ITC-MATH-GEN-02: Stage 3 division contains no divisor 0 and exact integer results', () => {
    for (let i = 0; i < 100; i++) {
      const eq = generateEquation(3, ['division']);
      expect(eq.operator).toBe('division');
      const [a, b] = eq.operands;
      expect(b).not.toBe(0);
      expect(a % b).toBe(0); // Exact division
      expect(eq.correctAnswer).toBe((a / b).toString());
    }
  });

  it('ITC-MATH-GEN-03: Invalid custom constraints throw error', () => {
    // Range is invalid: min > max
    const invalidConstraints = {
      operators: ['addition'] as any[],
      minOperandValue: 100,
      maxOperandValue: 10,
      allowNegatives: false,
      allowDecimals: false,
      allowRemainders: false,
      allowIndices: false,
      difficulty: 'normal' as any
    };
    
    expect(() => generateEquation(0, ['addition'], invalidConstraints)).toThrow('Invalid operand ranges');
  });

  it('Stage 4 indices bounds (Square and Cube)', () => {
    for (let i = 0; i < 100; i++) {
      const eq = generateEquation(4, ['indices']);
      expect(eq.operator).toBe('indices');
      // Indices are represented as A^B (e.g. 5^2 or 4^3)
      expect(eq.expression).toContain('^');
      
      const [base, exp] = eq.operands;
      if (exp === 2) {
        expect(base).toBeGreaterThanOrEqual(1);
        expect(base).toBeLessThanOrEqual(12);
        expect(eq.correctAnswer).toBe(Math.pow(base, 2).toString());
      } else if (exp === 3) {
        expect(base).toBeGreaterThanOrEqual(1);
        expect(base).toBeLessThanOrEqual(10);
        expect(eq.correctAnswer).toBe(Math.pow(base, 3).toString());
      } else {
        throw new Error(`Unexpected exponent: ${exp}`);
      }
    }
  });
});
