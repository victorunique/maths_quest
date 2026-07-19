import { describe, it, expect } from 'vitest';
import { aggregateSession } from '../../src/statistics/aggregator';
import { ProfileStatistics, SessionHistoryEntry } from '../../src/types';
import { createDefaultStatistics } from '../../src/constants/defaults';

describe('Statistics Module - aggregateSession (TDD)', () => {
  it('aggregates scores and operator breakdowns correctly', () => {
    const initialStats = createDefaultStatistics();
    
    const mockSession: SessionHistoryEntry = {
      sessionId: 'session-123',
      mode: 'focus',
      stage: 3,
      timestamp: '2026-07-19T15:00:00Z',
      durationSeconds: 120,
      score: 8,
      totalQuestions: 10,
      starsEarned: 8.5,
      questions: [
        { questionText: '5 x 4', userAnswer: '20', correctAnswer: '20', isCorrect: true, attempts: 1, timestamp: '2026-07-19T15:00:01Z' },
        { questionText: '6 x 7', userAnswer: '42', correctAnswer: '42', isCorrect: true, attempts: 1, timestamp: '2026-07-19T15:00:02Z' },
        { questionText: '12 ÷ 3', userAnswer: '4', correctAnswer: '4', isCorrect: true, attempts: 1, timestamp: '2026-07-19T15:00:03Z' },
        { questionText: '15 ÷ 5', userAnswer: '4', correctAnswer: '3', isCorrect: false, attempts: 2, timestamp: '2026-07-19T15:00:04Z' }, // incorrect
        { questionText: '10 + 20', userAnswer: '30', correctAnswer: '30', isCorrect: true, attempts: 1, timestamp: '2026-07-19T15:00:05Z' },
        { questionText: '15 - 5', userAnswer: '10', correctAnswer: '10', isCorrect: true, attempts: 1, timestamp: '2026-07-19T15:00:06Z' },
        { questionText: '8 + 2', userAnswer: '10', correctAnswer: '10', isCorrect: true, attempts: 1, timestamp: '2026-07-19T15:00:07Z' },
        { questionText: '9 - 3', userAnswer: '6', correctAnswer: '6', isCorrect: true, attempts: 1, timestamp: '2026-07-19T15:00:08Z' },
        { questionText: '25 + 5', userAnswer: '30', correctAnswer: '30', isCorrect: true, attempts: 1, timestamp: '2026-07-19T15:00:09Z' },
        { questionText: '30 - 10', userAnswer: '5', correctAnswer: '20', isCorrect: false, attempts: 2, timestamp: '2026-07-19T15:00:10Z' } // incorrect
      ]
    };

    // Map questions to operations manually to simulate the aggregator mapping logic
    // (5x4 and 6x7 are multiplication; 12/3 and 15/5 are division; 10+20, 8+2, 25+5 are addition; 15-5, 9-3, 30-10 are subtraction)
    // We expect:
    // addition: 3 Q, 3 Correct
    // subtraction: 3 Q, 2 Correct
    // multiplication: 2 Q, 2 Correct
    // division: 2 Q, 1 Correct
    // total solved: 10, total correct: 8. accuracy: 80%

    const updated = aggregateSession(initialStats, mockSession, (text: string) => {
      if (text.includes('x') || text.includes('×')) return 'multiplication';
      if (text.includes('÷') || text.includes('/')) return 'division';
      if (text.includes('+')) return 'addition';
      if (text.includes('-')) return 'subtraction';
      return 'addition';
    });

    expect(updated.totalQuestionsSolved).toBe(10);
    expect(updated.totalCorrectAnswers).toBe(8);
    expect(updated.overallAccuracy).toBe(0.8);

    expect(updated.operatorBreakdown.addition.totalQuestions).toBe(3);
    expect(updated.operatorBreakdown.addition.totalCorrect).toBe(3);
    expect(updated.operatorBreakdown.subtraction.totalQuestions).toBe(3);
    expect(updated.operatorBreakdown.subtraction.totalCorrect).toBe(2);
    expect(updated.operatorBreakdown.multiplication.totalQuestions).toBe(2);
    expect(updated.operatorBreakdown.multiplication.totalCorrect).toBe(2);
    expect(updated.operatorBreakdown.division.totalQuestions).toBe(2);
    expect(updated.operatorBreakdown.division.totalCorrect).toBe(1);

    // Heatmap update check
    expect(updated.activityHeatmap['2026-07-19']).toBe(10);
  });
});
