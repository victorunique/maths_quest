import React from 'react';

interface BlitzTimerProps {
  seconds: number;
  maxSeconds?: number;
}

export const BlitzTimer: React.FC<BlitzTimerProps> = ({ seconds, maxSeconds = 60 }) => {
  // Determine color based on time left
  let strokeColor = 'stroke-emerald-500';
  let textColor = 'text-emerald-500';
  let glowClass = '';

  if (seconds <= 5) {
    strokeColor = 'stroke-rose-500';
    textColor = 'text-rose-500';
    glowClass = 'animate-pulse scale-105';
  } else if (seconds <= 15) {
    strokeColor = 'stroke-amber-500';
    textColor = 'text-amber-500';
  }

  // Calculate SVG stroke offset
  const radius = 24;
  const strokeWidth = 4;
  const circumference = 2 * Math.PI * radius; // ~150.8
  const offset = circumference - (seconds / maxSeconds) * circumference;

  return (
    <div className={`relative flex items-center justify-center w-16 h-16 transition-all duration-300 select-none ${glowClass}`}>
      {/* SVG Circular Ring */}
      <svg className="w-full h-full -rotate-90">
        {/* Track */}
        <circle
          cx="32"
          cy="32"
          r={radius}
          strokeWidth={strokeWidth}
          className="stroke-gray-200 fill-transparent"
        />
        {/* Fill */}
        <circle
          cx="32"
          cy="32"
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={`fill-transparent transition-all duration-1000 ease-linear ${strokeColor}`}
        />
      </svg>

      {/* Countdown Text */}
      <span className={`absolute font-black text-lg sm:text-xl tracking-tight ${textColor}`}>
        {seconds}
      </span>
    </div>
  );
};
