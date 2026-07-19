import React from 'react';

interface AnswerDisplayProps {
  expression: string;
  userAnswer: string;
  isIncorrectAttempt: boolean;
  onClearEmptySubmit: () => void;
}

export const AnswerDisplay: React.FC<AnswerDisplayProps> = ({
  expression,
  userAnswer,
  isIncorrectAttempt,
  onClearEmptySubmit
}) => {
  // Trigger shake class and clear on animation end
  const shakeClass = isIncorrectAttempt ? 'animate-shake border-rose-400 bg-rose-50' : 'border-brand-primary bg-app-surface';

  return (
    <div className="flex flex-col items-center justify-center my-6 py-4 px-6 w-full select-none">
      {/* Math Equation Expression (4rem, extra bold per typography specs) */}
      <div 
        className="text-5xl sm:text-6xl font-black tracking-tight text-app-text mb-4 font-sans text-center"
        aria-label={`Equation: ${expression}`}
      >
        {expression}
      </div>

      <div 
        aria-label="User Answer draft"
        className={`flex items-center justify-center min-w-[160px] min-h-[64px] px-6 border-3 rounded-2xl shadow-sm text-3xl font-black transition-all ${shakeClass}`}
        onAnimationEnd={onClearEmptySubmit}
      >
        {userAnswer ? (
          <span className="text-app-text">{userAnswer}</span>
        ) : (
          <span className="text-gray-300 animate-pulse">?</span>
        )}
      </div>
    </div>
  );
};
