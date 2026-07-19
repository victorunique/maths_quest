import { describe, it, expect } from 'vitest';
import { getHint } from '../../src/math/hints/hintGenerator';
import { Equation } from '../../src/types';

describe('Hint Engine - getHint (TDD)', () => {
  it('ITC-HINT-GEN-01: Exponent expansion hint for indices', () => {
    const indicesEq: Equation = {
      id: 'eq-ind',
      expression: '5^3',
      latexExpression: '5^{3}',
      correctAnswer: '125',
      operands: [5, 3],
      operator: 'indices'
    };

    const hint = getHint(indicesEq, 2);
    expect(hint.textEN).toContain('5 × 5 × 5');
    expect(hint.textGA).toContain('5 × 5 × 5');
    expect(hint.visualAid).toBeDefined();
    expect(hint.visualAid?.type).toBe('exponent-expansion');
    expect(hint.visualAid?.data).toBe('5 × 5 × 5');
  });

  it('Multiplication array hint', () => {
    const multEq: Equation = {
      id: 'eq-mul',
      expression: '4 x 3',
      latexExpression: '4 \\times 3',
      correctAnswer: '12',
      operands: [4, 3],
      operator: 'multiplication'
    };

    const hint = getHint(multEq, 2);
    expect(hint.textEN).toContain('4 groups of 3');
    expect(hint.textGA).toContain('4 ghrúpa de 3');
    expect(hint.visualAid?.type).toBe('multiplication-array');
    expect(hint.visualAid?.data).toEqual({ rows: 4, cols: 3 });
  });

  it('Division multiplication prompts', () => {
    const divEq: Equation = {
      id: 'eq-div',
      expression: '12 ÷ 3',
      latexExpression: '12 \\div 3',
      correctAnswer: '4',
      operands: [12, 3],
      operator: 'division'
    };

    const hint = getHint(divEq, 2);
    expect(hint.textEN).toContain('what times 3 equals 12');
    expect(hint.textGA).toContain('cad a iolrú faoi 3 a thugann 12');
  });
});
