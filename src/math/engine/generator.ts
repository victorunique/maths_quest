import type { Stage, Operator, Equation, CustomModeConstraints } from '../../types';

// Helper to generate a random integer in [min, max]
function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Generate unique ID for equation
function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

/**
 * Generates an arithmetic equation according to Irish PMC stages or custom constraints.
 */
export function generateEquation(
  stage: Stage,
  activeOperators?: Operator[],
  customConstraints?: CustomModeConstraints
): Equation {
  // 1. Resolve custom constraints
  if (stage === 0) {
    if (!customConstraints) {
      throw new Error('Custom constraints are required for Stage 0');
    }
    const { minOperandValue, maxOperandValue, operators } = customConstraints;
    if (minOperandValue > maxOperandValue) {
      throw new Error('Invalid operand ranges');
    }
    if (!operators || operators.length === 0) {
      throw new Error('Select at least one operator');
    }
  }

  // 2. Determine operators to choose from
  let ops: Operator[] = [];
  if (stage === 0 && customConstraints) {
    ops = customConstraints.operators;
  } else if (stage === 1) {
    ops = activeOperators && activeOperators.length > 0 ? activeOperators : ['addition', 'subtraction'];
  } else if (stage === 2) {
    ops = activeOperators && activeOperators.length > 0 ? activeOperators : ['addition', 'subtraction'];
  } else if (stage === 3) {
    ops = activeOperators && activeOperators.length > 0 
      ? activeOperators.filter(o => ['addition', 'subtraction', 'multiplication', 'division'].includes(o))
      : ['addition', 'subtraction', 'multiplication', 'division'];
  } else if (stage === 4) {
    ops = activeOperators && activeOperators.length > 0 ? activeOperators : ['addition', 'subtraction', 'multiplication', 'division', 'indices', 'bomdas'];
  }

  if (ops.length === 0) {
    ops = ['addition'];
  }

  // Pick a random operator from active list
  const operator = ops[randomInt(0, ops.length - 1)];

  // 3. Delegate to generator by operator and stage
  switch (operator) {
    case 'addition':
      return generateAddition(stage, customConstraints);
    case 'subtraction':
      return generateSubtraction(stage, customConstraints);
    case 'multiplication':
      return generateMultiplication(stage, customConstraints);
    case 'division':
      return generateDivision(stage, customConstraints);
    case 'indices':
      return generateIndices(stage, customConstraints);
    case 'bomdas':
      return generateBomdas(stage, customConstraints);
    default:
      return generateAddition(stage, customConstraints);
  }
}

function generateAddition(stage: Stage, custom?: CustomModeConstraints): Equation {
  let a = 0;
  let b = 0;
  let ansStr = '';

  if (stage === 1) {
    // Stage 1 Addition: sum <= 10, no carrying
    a = randomInt(0, 10);
    b = randomInt(0, 10 - a);
    ansStr = (a + b).toString();
  } else if (stage === 2) {
    // Stage 2 Addition: operands 0-99, sum <= 99, carry allowed
    a = randomInt(0, 99);
    b = randomInt(0, 99 - a);
    ansStr = (a + b).toString();
  } else if (stage === 3) {
    // Stage 3 Addition: operands 0-999, sum <= 999
    a = randomInt(0, 999);
    b = randomInt(0, 999 - a);
    ansStr = (a + b).toString();
  } else if (stage === 4) {
    // Stage 4 Addition: decimals, negatives, standard
    const roll = Math.random();
    if (roll < 0.3) {
      // Decimals (1 decimal place)
      a = randomInt(10, 990) / 10;
      b = randomInt(10, 990) / 10;
      ansStr = (Math.round((a + b) * 10) / 10).toString();
    } else if (roll < 0.6) {
      // Negatives
      a = randomInt(-100, 100);
      b = randomInt(-100, 100);
      ansStr = (a + b).toString();
    } else {
      // Standard large sum
      a = randomInt(0, 4999);
      b = randomInt(0, 4999);
      ansStr = (a + b).toString();
    }
  } else if (stage === 0 && custom) {
    // Custom Stage
    if (custom.allowDecimals && Math.random() < 0.5) {
      a = randomInt(custom.minOperandValue * 10, custom.maxOperandValue * 10) / 10;
      b = randomInt(custom.minOperandValue * 10, custom.maxOperandValue * 10) / 10;
      ansStr = (Math.round((a + b) * 10) / 10).toString();
    } else {
      a = randomInt(custom.minOperandValue, custom.maxOperandValue);
      b = randomInt(custom.minOperandValue, custom.maxOperandValue);
      ansStr = (a + b).toString();
    }
  }

  const expr = `${a} + ${b}`;
  return {
    id: generateId(),
    expression: expr,
    latexExpression: expr,
    correctAnswer: ansStr,
    operands: [a, b],
    operator: 'addition'
  };
}

function generateSubtraction(stage: Stage, custom?: CustomModeConstraints): Equation {
  let a = 0;
  let b = 0;
  let ansStr = '';

  if (stage === 1) {
    // Stage 1 Subtraction: operands 0-10, A >= B, no borrowing
    a = randomInt(0, 10);
    if (a === 10) {
      b = Math.random() < 0.5 ? 0 : 10; // no borrow from tens place if A=10
    } else {
      // A <= 9: since A is single-digit, any B <= A requires no borrow
      b = randomInt(0, a);
    }
    ansStr = (a - b).toString();
  } else if (stage === 2) {
    // Stage 2 Subtraction: operands 0-99, A >= B, borrow allowed
    a = randomInt(0, 99);
    b = randomInt(0, a);
    ansStr = (a - b).toString();
  } else if (stage === 3) {
    // Stage 3 Subtraction: operands 0-999, A >= B
    a = randomInt(0, 999);
    b = randomInt(0, a);
    ansStr = (a - b).toString();
  } else if (stage === 4) {
    // Stage 4 Subtraction: decimals, negatives, standard
    const roll = Math.random();
    if (roll < 0.3) {
      // Decimals (1 decimal place)
      a = randomInt(10, 990) / 10;
      b = randomInt(10, a * 10) / 10;
      ansStr = (Math.round((a - b) * 10) / 10).toString();
    } else if (roll < 0.6) {
      // Negatives
      a = randomInt(-100, 100);
      b = randomInt(-100, 100);
      ansStr = (a - b).toString();
    } else {
      // Standard large subtraction
      a = randomInt(100, 9999);
      b = randomInt(0, a);
      ansStr = (a - b).toString();
    }
  } else if (stage === 0 && custom) {
    // Custom Stage
    if (custom.allowDecimals && Math.random() < 0.5) {
      a = randomInt(custom.minOperandValue * 10, custom.maxOperandValue * 10) / 10;
      const minB = custom.allowNegatives ? custom.minOperandValue * 10 : 0;
      b = randomInt(minB, custom.allowNegatives ? custom.maxOperandValue * 10 : a * 10) / 10;
      ansStr = (Math.round((a - b) * 10) / 10).toString();
    } else {
      a = randomInt(custom.minOperandValue, custom.maxOperandValue);
      const minB = custom.allowNegatives ? custom.minOperandValue : 0;
      b = randomInt(minB, custom.allowNegatives ? custom.maxOperandValue : a);
      ansStr = (a - b).toString();
    }
  }

  const expr = `${a} - ${b}`;
  return {
    id: generateId(),
    expression: expr,
    latexExpression: expr,
    correctAnswer: ansStr,
    operands: [a, b],
    operator: 'subtraction'
  };
}

function generateMultiplication(stage: Stage, custom?: CustomModeConstraints): Equation {
  let a = 0;
  let b = 0;
  let ansStr = '';

  if (stage === 1 || stage === 2) {
    // Multiplication is not in Stage 1/2, fallback to addition
    return generateAddition(stage, custom);
  } else if (stage === 3) {
    // Stage 3 Multiplication: times table 0-12
    a = randomInt(0, 12);
    b = randomInt(0, 12);
    ansStr = (a * b).toString();
  } else if (stage === 4) {
    // Stage 4 Multiplication: times table (0-12) or double digit by single digit
    const roll = Math.random();
    if (roll < 0.5) {
      // Times tables
      a = randomInt(0, 12);
      b = randomInt(0, 12);
    } else {
      // Double by single
      a = randomInt(10, 99);
      b = randomInt(2, 9);
    }
    ansStr = (a * b).toString();
  } else if (stage === 0 && custom) {
    // Custom Stage
    a = randomInt(custom.minOperandValue, Math.min(custom.maxOperandValue, 100));
    b = randomInt(custom.minOperandValue, Math.min(custom.maxOperandValue, 20));
    ansStr = (a * b).toString();
  }

  const expr = `${a} × ${b}`;
  return {
    id: generateId(),
    expression: expr,
    latexExpression: `${a} \\times ${b}`,
    correctAnswer: ansStr,
    operands: [a, b],
    operator: 'multiplication'
  };
}

function generateDivision(stage: Stage, custom?: CustomModeConstraints): Equation {
  let a = 0;
  let b = 0;
  let ansStr = '';

  if (stage === 1 || stage === 2) {
    // Not in Stage 1/2
    return generateAddition(stage, custom);
  } else if (stage === 3) {
    // Stage 3 Division: exact division matching times tables
    b = randomInt(1, 12); // Divisor (not 0)
    const quotient = randomInt(0, 12);
    a = b * quotient; // Dividend
    ansStr = quotient.toString();
  } else if (stage === 4) {
    // Stage 4 Division: exact, remainders, or decimals
    const roll = Math.random();
    if (roll < 0.4) {
      // Exact division
      b = randomInt(2, 12);
      const quotient = randomInt(1, 15);
      a = b * quotient;
      ansStr = quotient.toString();
    } else if (roll < 0.7) {
      // Division with remainder: A ÷ B = Q R R2
      b = randomInt(2, 12);
      a = randomInt(5, 100);
      const q = Math.floor(a / b);
      const r = a % b;
      ansStr = `${q} R ${r}`;
    } else {
      // Division with decimal result (restrict divisors to 2, 4, 5 for clean fractions)
      const cleanDivisors = [2, 4, 5, 8];
      b = cleanDivisors[randomInt(0, cleanDivisors.length - 1)];
      a = randomInt(1, 40);
      const res = a / b;
      ansStr = (Math.round(res * 100) / 100).toString();
    }
  } else if (stage === 0 && custom) {
    // Custom Stage
    b = randomInt(Math.max(1, custom.minOperandValue), Math.min(custom.maxOperandValue, 20));
    if (custom.allowRemainders && Math.random() < 0.5) {
      a = randomInt(custom.minOperandValue, custom.maxOperandValue);
      const q = Math.floor(a / b);
      const r = a % b;
      ansStr = `${q} R ${r}`;
    } else if (custom.allowDecimals && Math.random() < 0.5) {
      const cleanDivisors = [2, 4, 5, 8];
      b = cleanDivisors.includes(b) ? b : 2;
      a = randomInt(custom.minOperandValue, custom.maxOperandValue);
      ansStr = (Math.round((a / b) * 100) / 100).toString();
    } else {
      // Exact division fallback
      const q = randomInt(custom.minOperandValue, Math.min(custom.maxOperandValue, 20));
      a = b * q;
      ansStr = q.toString();
    }
  }

  const expr = `${a} ÷ ${b}`;
  return {
    id: generateId(),
    expression: expr,
    latexExpression: `${a} \\div ${b}`,
    correctAnswer: ansStr,
    operands: [a, b],
    operator: 'division'
  };
}

function generateIndices(stage: Stage, custom?: CustomModeConstraints): Equation {
  let base = 0;
  let exp = 2;
  let ansStr = '';

  if (stage === 1 || stage === 2 || stage === 3) {
    // Fallback
    return generateAddition(stage, custom);
  } else if (stage === 4) {
    // Stage 4 Indices: square (1-12^2) or cube (1-10^3)
    const isSquare = Math.random() < 0.5;
    if (isSquare) {
      base = randomInt(1, 12);
      exp = 2;
    } else {
      base = randomInt(1, 10);
      exp = 3;
    }
    ansStr = Math.pow(base, exp).toString();
  } else if (stage === 0 && custom) {
    // Custom Mode Indices
    base = randomInt(1, 12);
    exp = Math.random() < 0.5 ? 2 : 3;
    ansStr = Math.pow(base, exp).toString();
  }

  // Format indices nicely for display (e.g. 5² or 5³)
  const expr = `${base}^${exp}`;
  return {
    id: generateId(),
    expression: expr,
    latexExpression: `${base}^{${exp}}`,
    correctAnswer: ansStr,
    operands: [base, exp],
    operator: 'indices'
  };
}

function generateBomdas(stage: Stage, custom?: CustomModeConstraints): Equation {
  // Stage 4 only: composite operations with 3 operands, 2 operators
  // Templates:
  // 1: A + B * C
  // 2: (A + B) * C
  // 3: A * B - C
  // 4: A + B - C
  const templateIdx = randomInt(1, 4);
  let expr = '';
  let latex = '';
  let ans = 0;
  let operands: number[] = [];

  const a = randomInt(2, 10);
  const b = randomInt(2, 10);
  const c = randomInt(2, 10);

  if (templateIdx === 1) {
    expr = `${a} + ${b} × ${c}`;
    latex = `${a} + ${b} \\times ${c}`;
    ans = a + (b * c);
    operands = [a, b, c];
  } else if (templateIdx === 2) {
    expr = `(${a} + ${b}) × ${c}`;
    latex = `(${a} + ${b}) \\times ${c}`;
    ans = (a + b) * c;
    operands = [a, b, c];
  } else if (templateIdx === 3) {
    expr = `${a} × ${b} - ${c}`;
    latex = `${a} \\times ${b} - ${c}`;
    ans = (a * b) - c;
    operands = [a, b, c];
  } else {
    // A + B - C
    expr = `${a} + ${b} - ${c}`;
    latex = `${a} + ${b} - ${c}`;
    ans = a + b - c;
    operands = [a, b, c];
  }

  return {
    id: generateId(),
    expression: expr,
    latexExpression: latex,
    correctAnswer: ans.toString(),
    operands,
    operator: 'bomdas'
  };
}
