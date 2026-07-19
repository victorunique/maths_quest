import React from 'react';

interface ActivityHeatmapProps {
  activity: Record<string, number>; // YYYY-MM-DD -> question count
}

export const ActivityHeatmap: React.FC<ActivityHeatmapProps> = ({ activity }) => {
  // Generate the list of last 30 date strings (inclusive of today)
  const generateLast30Days = (): string[] => {
    const list: string[] = [];
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      list.push(d.toISOString().split('T')[0]);
    }
    return list;
  };

  const dates = generateLast30Days();

  // Helper to determine background color based on question count
  const getCellColor = (count: number): string => {
    if (!count || count === 0) return 'bg-gray-200 border-gray-300';
    if (count < 10) return 'bg-emerald-100 border-emerald-200 text-emerald-800';
    if (count < 20) return 'bg-emerald-300 border-emerald-400 text-emerald-900';
    return 'bg-emerald-500 border-emerald-600 text-white';
  };

  const formatDateLabel = (dateStr: string): string => {
    const [,, day] = dateStr.split('-');
    return day;
  };

  return (
    <div className="flex flex-col select-none">
      {/* Grid wrapper */}
      <div className="flex flex-wrap gap-2 justify-center max-w-[290px] sm:max-w-[400px] mx-auto py-2">
        {dates.map(date => {
          const count = activity[date] || 0;
          const color = getCellColor(count);
          
          return (
            <div
              key={date}
              title={`${date}: ${count} questions`}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg border flex items-center justify-center text-[10px] font-black shadow-sm ${color}`}
            >
              {formatDateLabel(date)}
            </div>
          );
        })}
      </div>

      {/* Heatmap Legend */}
      <div className="flex justify-center items-center gap-4 mt-3 text-xs text-app-text-muted">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-4 h-4 rounded bg-gray-200 border border-gray-300" title="0 solved" />
          <div className="w-4 h-4 rounded bg-emerald-100 border border-emerald-200" title="1-9 solved" />
          <div className="w-4 h-4 rounded bg-emerald-300 border border-emerald-400" title="10-19 solved" />
          <div className="w-4 h-4 rounded bg-emerald-500 border border-emerald-600" title="20+ solved" />
        </div>
        <span>More</span>
      </div>
    </div>
  );
};
