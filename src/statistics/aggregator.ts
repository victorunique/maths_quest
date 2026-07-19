import type { ProfileStatistics, SessionHistoryEntry, Operator } from '../types';

/**
 * Aggregates results of a completed practice session into profile statistics.
 */
export function aggregateSession(
  stats: ProfileStatistics,
  session: SessionHistoryEntry,
  mapOperator?: (text: string) => Operator
): ProfileStatistics {
  const updated = {
    ...stats,
    operatorBreakdown: {
      addition: { ...stats.operatorBreakdown.addition },
      subtraction: { ...stats.operatorBreakdown.subtraction },
      multiplication: { ...stats.operatorBreakdown.multiplication },
      division: { ...stats.operatorBreakdown.division },
      indices: { ...stats.operatorBreakdown.indices },
      bomdas: { ...stats.operatorBreakdown.bomdas }
    },
    activityHeatmap: { ...stats.activityHeatmap }
  };

  // 1. Update overall summary
  updated.totalQuestionsSolved += session.totalQuestions;
  updated.totalCorrectAnswers += session.score;
  updated.overallAccuracy = updated.totalQuestionsSolved > 0
    ? updated.totalCorrectAnswers / updated.totalQuestionsSolved
    : 0;

  // Round accuracy
  updated.overallAccuracy = Math.round(updated.overallAccuracy * 10000) / 10000;

  // Helper mapper to determine arithmetic type from equation text
  const getOperatorType = mapOperator || ((text: string): Operator => {
    if (text.includes('x') || text.includes('×')) return 'multiplication';
    if (text.includes('÷') || text.includes('/')) return 'division';
    if (text.includes('^')) return 'indices';
    if (text.includes('+')) return 'addition';
    if (text.includes('-')) return 'subtraction';
    return 'bomdas';
  });

  // 2. Update operator breakdown
  session.questions.forEach(q => {
    const op = getOperatorType(q.questionText);
    if (updated.operatorBreakdown[op]) {
      updated.operatorBreakdown[op].totalQuestions += 1;
      if (q.isCorrect) {
        updated.operatorBreakdown[op].totalCorrect += 1;
      }
    }
  });

  // 3. Update heatmap
  const dateStr = session.timestamp.split('T')[0];
  updated.activityHeatmap[dateStr] = (updated.activityHeatmap[dateStr] || 0) + session.totalQuestions;

  return updated;
}
