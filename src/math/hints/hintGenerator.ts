import type { Equation, Hint } from '../../types';

/**
 * Calculates progressive scaffolding visual or textual hints.
 */
export function getHint(equation: Equation, wrongAttemptsCount: number): Hint {
  const { operands, operator, expression } = equation;

  switch (operator) {
    case 'indices': {
      const [base, exp] = operands;
      const expansion = Array(exp).fill(base).join(' × ');
      return {
        textEN: `Remember: ${base}^${exp} means multiplying ${base} by itself ${exp} times: ${expansion}.`,
        textGA: `Cuimhnigh: ciallaíonn ${base}^${exp} ${base} a iolrú faoi féin ${exp} uair: ${expansion}.`,
        visualAid: {
          type: 'exponent-expansion',
          data: expansion
        }
      };
    }

    case 'multiplication': {
      const [a, b] = operands;
      return {
        textEN: `Think: ${a} groups of ${b}. You can draw an array of ${a} rows and ${b} columns.`,
        textGA: `Smaoinigh: ${a} ghrúpa de ${b}. Is féidir leat eagar de ${a} ró agus ${b} cholún a tharraingt.`,
        visualAid: {
          type: 'multiplication-array',
          data: { rows: a, cols: b }
        }
      };
    }

    case 'division': {
      const [a, b] = operands;
      const isRemainder = equation.correctAnswer.includes('R');
      if (isRemainder) {
        return {
          textEN: `Think: what times ${b} gets closest to ${a} without going over? The leftover is the remainder.`,
          textGA: `Smaoinigh: cad a iolrú faoi ${b} a théann chomh gar do ${a} gan dul thairis? Is é an fuílleach an chuid eile.`,
          visualAid: {
            type: 'text-clue',
            data: { divisor: b, target: a }
          }
        };
      }
      return {
        textEN: `Think: what times ${b} equals ${a}? Use your ${b} times table.`,
        textGA: `Smaoinigh: cad a iolrú faoi ${b} a thugann ${a}? Bain úsáid as do thábla ${b}.`,
        visualAid: {
          type: 'text-clue',
          data: { divisor: b, target: a }
        }
      };
    }

    case 'addition': {
      const [a, b] = operands;
      return {
        textEN: `Start with ${a} beads and count ${b} more beads.`,
        textGA: `Tosaigh le ${a} choirnín agus comhair ${b} choirnín sa bhreis.`,
        visualAid: {
          type: 'counting-beads',
          data: { a, b }
        }
      };
    }

    case 'subtraction': {
      const [a, b] = operands;
      return {
        textEN: `Start with ${a} blocks and take away ${b} blocks. How many are left?`,
        textGA: `Tosaigh le ${a} bhloc agus tóg ${b} bhloc chun siúil. Cé mhéad atá fágtha?`,
        visualAid: {
          type: 'place-value-blocks',
          data: { a, b }
        }
      };
    }

    case 'bomdas': {
      return {
        textEN: "Remember the order of operations (BOMDAS): Brackets first, then Order (indices), then Multiplication/Division, then Addition/Subtraction.",
        textGA: "Cuimhnigh ar ord na n-oibríochtaí (BOMDAS): Lúibíní ar dtús, ansin Ord (innéacsanna), ansin Iolrú/Roinnt, ansin Suimiú/Dealú."
      };
    }

    default:
      return {
        textEN: `Review the equation: ${expression}. Take your time!`,
        textGA: `Athbhreithnigh an chothromóid: ${expression}. Tóg do chuid ama!`
      };
  }
}
