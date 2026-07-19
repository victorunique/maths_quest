import React from 'react';

export type MascotState = 'thinking' | 'celebrating' | 'puzzled' | 'sleeping';

interface MascotPanelProps {
  state: MascotState;
  className?: string;
}

export const MascotPanel: React.FC<MascotPanelProps> = ({ state, className = '' }) => {
  let emoji = '🦉';
  let badge = '✏️';
  let speechEN = 'Let\'s solve this one!';
  let speechGA = 'Réitímid an ceann seo!';
  let bubbleColor = 'bg-sky-50 border-sky-100 text-sky-700';

  if (state === 'celebrating') {
    emoji = '🦉';
    badge = '🎉';
    speechEN = 'Fantastic! You got it!';
    speechGA = 'Sármhaith! Tá sé agat!';
    bubbleColor = 'bg-emerald-50 border-emerald-100 text-emerald-700';
  } else if (state === 'puzzled') {
    emoji = '🦉';
    badge = '❓';
    speechEN = 'Not quite. Try again!';
    speechGA = 'Ní hea go díreach. Bain triail eile as!';
    bubbleColor = 'bg-amber-50 border-amber-100 text-amber-700';
  } else if (state === 'sleeping') {
    emoji = '🦉';
    badge = '💤';
    speechEN = 'Zzz... ready when you are!';
    speechGA = 'Zzz... réidh nuair a bhíonn tusa!';
    bubbleColor = 'bg-slate-50 border-slate-100 text-slate-700';
  }

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      {/* Speech bubble */}
      <div className={`relative px-4 py-2 border rounded-2xl text-xs sm:text-sm font-bold shadow-sm max-w-[200px] text-center mb-3 animate-scaleUp ${bubbleColor}`}>
        <p className="block">{speechEN}</p>
        <p className="block text-[10px] sm:text-xs opacity-75 mt-0.5">{speechGA}</p>
        {/* Bubble arrow pointing down */}
        <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-inherit" />
      </div>

      {/* Owl Mascot Emoji Container */}
      <div className="relative w-20 h-20 bg-app-surface border border-gray-200/50 rounded-full flex items-center justify-center text-5xl shadow-sm hover:scale-105 transition duration-200">
        <span>{emoji}</span>
        {/* Overlapping status badge */}
        <div className="absolute bottom-0 right-0 w-7 h-7 bg-white rounded-full border border-gray-200 flex items-center justify-center text-base shadow-sm">
          <span>{badge}</span>
        </div>
      </div>
    </div>
  );
};
