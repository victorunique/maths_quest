import React from 'react';
import type { Hint } from '../types';
import { useSettings } from '../context/SettingsContext';

interface HintPanelProps {
  hint: Hint | null;
  isOpen: boolean;
  onClose: () => void;
}

export const HintPanel: React.FC<HintPanelProps> = ({ hint, isOpen, onClose }) => {
  const { settings } = useSettings();
  if (!isOpen || !hint) return null;

  const hintText = settings.language === 'ga' ? hint.textGA : hint.textEN;

  // Render progressive scaffolding visual aid (AC 5.2)
  const renderVisualAid = () => {
    if (!hint.visualAid) return null;

    const { type, data } = hint.visualAid;

    switch (type) {
      case 'counting-beads': {
        const { a, b } = data;
        return (
          <div className="flex flex-col gap-2 items-center justify-center p-3 bg-white rounded-2xl border border-gray-200">
            {/* Bead row A */}
            <div className="flex gap-1 flex-wrap justify-center">
              {Array.from({ length: a }).map((_, i) => (
                <div key={`bead-a-${i}`} className="w-5 h-5 rounded-full bg-rose-400 border border-rose-500 shadow-sm" />
              ))}
            </div>
            <div className="text-xs font-bold text-gray-400">+</div>
            {/* Bead row B */}
            <div className="flex gap-1 flex-wrap justify-center">
              {Array.from({ length: b }).map((_, i) => (
                <div key={`bead-b-${i}`} className="w-5 h-5 rounded-full bg-sky-400 border border-sky-500 shadow-sm" />
              ))}
            </div>
          </div>
        );
      }

      case 'multiplication-array': {
        const { rows, cols } = data;
        // Limit display sizes to prevent huge arrays from blowing up layouts
        const displayRows = Math.min(rows, 12);
        const displayCols = Math.min(cols, 12);

        return (
          <div className="flex flex-col gap-1 items-center justify-center p-3 bg-white rounded-2xl border border-gray-200">
            <div className="flex flex-col gap-1.5">
              {Array.from({ length: displayRows }).map((_, r) => (
                <div key={`row-${r}`} className="flex gap-1.5">
                  {Array.from({ length: displayCols }).map((_, c) => (
                    <div key={`dot-${r}-${c}`} className="w-3 h-3 rounded-full bg-brand-primary/80 border border-brand-primary" />
                  ))}
                </div>
              ))}
            </div>
            {(rows > 12 || cols > 12) && (
              <span className="text-[10px] text-gray-400 mt-2">Array truncated for display...</span>
            )}
          </div>
        );
      }

      case 'exponent-expansion': {
        return (
          <div className="p-3 bg-white rounded-2xl border border-gray-200 text-center font-black text-xl text-brand-primary tracking-wide">
            {data}
          </div>
        );
      }

      case 'place-value-blocks': {
        const { a, b } = data;
        // Render blocks for A, and separate crossed out blocks for B
        const tensA = Math.floor(a / 10);
        const unitsA = a % 10;
        
        return (
          <div className="flex gap-6 items-center justify-center p-3 bg-white rounded-2xl border border-gray-200">
            {tensA > 0 && (
              <div className="flex flex-col gap-1 items-center">
                <span className="text-[9px] font-black text-gray-400 uppercase">Tens</span>
                <div className="flex gap-1">
                  {Array.from({ length: tensA }).map((_, i) => (
                    // 10-block column representation
                    <div key={`ten-${i}`} className="flex flex-col border border-emerald-400 rounded-sm w-3">
                      {Array.from({ length: 10 }).map((_, j) => (
                        <div key={`ten-cell-${j}`} className="h-1 bg-emerald-100 border-b border-b-emerald-300 last:border-0" />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="flex flex-col gap-1 items-center">
              <span className="text-[9px] font-black text-gray-400 uppercase">Units</span>
              <div className="flex gap-1 flex-wrap max-w-[80px]">
                {Array.from({ length: unitsA }).map((_, i) => (
                  <div key={`unit-${i}`} className="w-3 h-3 bg-emerald-100 border border-emerald-400 rounded-sm" />
                ))}
              </div>
            </div>
          </div>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-app-surface border-t-3 border-t-brand-primary shadow-2xl rounded-t-[32px] p-6 animate-slideIn select-none max-w-[800px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-extrabold text-app-text text-base sm:text-lg flex items-center gap-1.5">
          <span>💡</span>
          <span>Leide / Clue</span>
        </h3>
        
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-gray-150 border border-gray-200 flex items-center justify-center text-sm hover:bg-gray-200 transition active:scale-90"
          aria-label="Close Hint Panel"
        >
          ✕
        </button>
      </div>

      {/* Body content */}
      <div className="flex flex-col gap-5">
        <p className="text-app-text font-bold text-sm sm:text-base leading-relaxed text-center">
          {hintText}
        </p>

        {/* Visual scaffolding container */}
        <div className="flex justify-center">
          {renderVisualAid()}
        </div>
      </div>
    </div>
  );
};
