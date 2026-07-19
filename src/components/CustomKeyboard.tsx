import React from 'react';

interface CustomKeyboardProps {
  stage: number;
  onKeyPress: (key: string) => void;
  disabled?: boolean;
}

export const CustomKeyboard: React.FC<CustomKeyboardProps> = ({
  stage,
  onKeyPress,
  disabled = false
}) => {
  // Digit key layout configs
  const renderKeyButton = (key: string, label: React.ReactNode, extraClass = 'bg-app-surface text-app-text') => {
    return (
      <button
        key={key}
        type="button"
        onClick={() => !disabled && onKeyPress(key)}
        disabled={disabled}
        aria-label={`Input key ${key}`}
        className={`w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] rounded-2xl flex items-center justify-center font-black text-xl sm:text-2xl shadow-sm border border-gray-200/50 hover:brightness-95 active:brightness-90 transition select-none btn-tactile disabled:opacity-50 disabled:pointer-events-none ${extraClass}`}
      >
        {label}
      </button>
    );
  };

  // Keyboard rendering styles based on stage
  if (stage === 1) {
    // Stage 1: Digits 0-9, Delete. (3x4 grid, bottom-left empty)
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];
    return (
      <div className="grid grid-cols-3 gap-3 justify-center max-w-[240px] sm:max-w-[280px] mx-auto select-none">
        {keys.map((k, idx) => {
          if (k === '') return <div key={`empty-${idx}`} className="w-[60px] h-[60px] sm:w-[70px] sm:h-[70px]" />;
          if (k === '⌫') return renderKeyButton('BACKSPACE', '⌫', 'bg-rose-100 border-rose-200 text-rose-600');
          return renderKeyButton(k, k);
        })}
      </div>
    );
  }

  if (stage === 2 || stage === 3) {
    // Stage 2 & 3: Digits 0-9, Delete, Remainder R. (3x4 grid)
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'R', '0', '⌫'];
    return (
      <div className="grid grid-cols-3 gap-3 justify-center max-w-[240px] sm:max-w-[280px] mx-auto select-none">
        {keys.map(k => {
          if (k === '⌫') return renderKeyButton('BACKSPACE', '⌫', 'bg-rose-100 border-rose-200 text-rose-600');
          if (k === 'R') return renderKeyButton('R', 'R', 'bg-sky-100 border-sky-200 text-sky-600');
          return renderKeyButton(k, k);
        })}
      </div>
    );
  }

  // Stage 4 / Custom: Digits 0-9, Delete, Remainder, Negative, Decimal. (4 columns)
  // Layout grid structure:
  // Col 1-3: Digits
  // Col 4: Operations/Actions
  const numberKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '-', '0', '.'];
  const actionKeys = [
    { key: 'R', label: 'R', color: 'bg-sky-100 border-sky-200 text-sky-600' },
    { key: 'BACKSPACE', label: '⌫', color: 'bg-rose-100 border-rose-200 text-rose-600' },
    { key: 'ENTER', label: '↵', color: 'bg-emerald-500 border-emerald-600 text-white' }
  ];

  return (
    <div className="flex gap-4 justify-center items-stretch max-w-[340px] sm:max-w-[400px] mx-auto select-none">
      {/* 3-column digits grid */}
      <div className="grid grid-cols-3 gap-3">
        {numberKeys.map(k => {
          if (k === '-') return renderKeyButton('-', '−', 'bg-amber-100 border-amber-200 text-amber-600');
          if (k === '.') return renderKeyButton('.', '.', 'bg-gray-100 border-gray-200 text-gray-600');
          return renderKeyButton(k, k);
        })}
      </div>

      {/* 1-column action panel */}
      <div className="flex flex-col gap-3 justify-between">
        {actionKeys.map(act => {
          // Enter key should span larger if needed, or equal size
          const sizeClass = act.key === 'ENTER' ? 'flex-1 h-auto min-h-[60px]' : '';
          return renderKeyButton(act.key, act.label, `${act.color} ${sizeClass}`);
        })}
      </div>
    </div>
  );
};
