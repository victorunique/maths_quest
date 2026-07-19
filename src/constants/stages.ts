import type { Stage, Operator } from '../types';

export interface StageConfig {
  stage: Stage;
  nameEN: string;
  nameGA: string;
  levelsEN: string;
  levelsGA: string;
  topicsEN: string[];
  topicsGA: string[];
  operators: Operator[];
}

export const STAGES: StageConfig[] = [
  {
    stage: 1,
    nameEN: "Stage 1",
    nameGA: "Céim 1",
    levelsEN: "Junior & Senior Infants",
    levelsGA: "Naíonáin Shóisearacha & Shinsearacha",
    topicsEN: ["Addition (0-10)", "Subtraction (0-10)", "No Carrying or Borrowing"],
    topicsGA: ["Suimiú (0-10)", "Dealú (0-10)", "Gan Iompar nó Spleáchas"],
    operators: ["addition", "subtraction"]
  },
  {
    stage: 2,
    nameEN: "Stage 2",
    nameGA: "Céim 2",
    levelsEN: "1st & 2nd Class",
    levelsGA: "Rang 1 & 2",
    topicsEN: ["Place Value (0-99)", "Addition with Carry", "Subtraction with Borrow"],
    topicsGA: ["Luach Áite (0-99)", "Suimiú le hIompar", "Dealú le Spleáchas"],
    operators: ["addition", "subtraction"]
  },
  {
    stage: 3,
    nameEN: "Stage 3",
    nameGA: "Céim 3",
    levelsEN: "3rd & 4th Class",
    levelsGA: "Rang 3 & 4",
    topicsEN: ["Multi-digit Add/Sub", "Multiplication Tables (0-12)", "Exact Division (no remainders)"],
    topicsGA: ["Suimiú/Dealú Il-dhigit", "Táblaí Iolraithe (0-12)", "Roinnt Chruinn (gan fuílleach)"],
    operators: ["addition", "subtraction", "multiplication", "division"]
  },
  {
    stage: 4,
    nameEN: "Stage 4",
    nameGA: "Céim 4",
    levelsEN: "5th & 6th Class",
    levelsGA: "Rang 5 & 6",
    topicsEN: ["Decimals & Negatives", "Square & Cube Indices", "Composite Operations (BOMDAS)"],
    topicsGA: ["Deachúlacha & Diúltacha", "Innéacsanna Cearnacha & Ciúbacha", "Oibríochtaí Ilchodacha (BOMDAS)"],
    operators: ["addition", "subtraction", "multiplication", "division", "indices", "bomdas"]
  }
];
