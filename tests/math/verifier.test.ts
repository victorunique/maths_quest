import { describe, it, expect } from 'vitest';
import { verifyAnswer } from '../../src/math/engine/verifier';
import { Equation } from '../../src/types';

describe('Math Engine - verifyAnswer (TDD)', () => {
  const divisionRemainderEq: Equation = {
    id: 'eq-div-rem',
    expression: '17 ÷ 3',
    latexExpression: '17 \\div 3',
    correctAnswer: '5 R 2',
    operands: [17, 3],
    operator: 'division'
  };

  it('ITC-MATH-VAL-01: normalization of remainder formats (whitespace & case insensitive)', () => {
    expect(verifyAnswer(divisionRemainderEq, '5 R 2')).toBe(true);
    expect(verifyAnswer(divisionRemainderEq, '5 r 2')).toBe(true);
    expect(verifyAnswer(divisionRemainderEq, ' 5 R 2 ')).toBe(true);
    expect(verifyAnswer(divisionRemainderEq, '5R2')).toBe(true);
    expect(verifyAnswer(divisionRemainderEq, '5r2')).toBe(true);
    expect(verifyAnswer(divisionRemainderEq, '5 R2')).toBe(true);
    expect(verifyAnswer(divisionRemainderEq, '5R 2')).toBe(true);
    
    expect(verifyAnswer(divisionRemainderEq, '5')).toBe(false);
    expect(verifyAnswer(divisionRemainderEq, '5 R 3')).toBe(false);
    expect(verifyAnswer(divisionRemainderEq, '6 R 2')).toBe(false);
  });

  const decimalEq: Equation = {
    id: 'eq-dec',
    expression: '5 ÷ 2',
    latexExpression: '5 \\div 2',
    correctAnswer: '2.5',
    operands: [5, 2],
    operator: 'division'
  };

  it('ITC-MATH-VAL-02: floating-point precision matching within 1e-4 threshold', () => {
    expect(verifyAnswer(decimalEq, '2.5')).toBe(true);
    expect(verifyAnswer(decimalEq, '2.500')).toBe(true);
    expect(verifyAnswer(decimalEq, '2.5000')).toBe(true);
    expect(verifyAnswer(decimalEq, '2.50001')).toBe(false); // threshold 1e-4 exceeded
    expect(verifyAnswer(decimalEq, '2.5001')).toBe(false);  // threshold 1e-4 exceeded
    expect(verifyAnswer(decimalEq, '2.4999')).toBe(false);
    expect(verifyAnswer(decimalEq, '2')).toBe(false);
  });
  
  it('Standard integer verification', () => {
    const intEq: Equation = {
      id: 'eq-int',
      expression: '12 x 3',
      latexExpression: '12 \\times 3',
      correctAnswer: '36',
      operands: [12, 3],
      operator: 'multiplication'
    };
    expect(verifyAnswer(intEq, '36')).toBe(true);
    expect(verifyAnswer(intEq, ' 36 ')).toBe(true);
    expect(verifyAnswer(intEq, '35')).toBe(false);
  });
});
