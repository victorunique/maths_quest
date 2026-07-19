import React from 'react';

interface ModalProps {
  isOpen: boolean;
  title: string;
  onClose?: () => void;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  confirmButtonClass?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  title,
  onClose,
  confirmText,
  cancelText,
  onConfirm,
  confirmButtonClass = 'bg-brand-primary text-white',
  children
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Blur background overlay */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-md" 
        onClick={onClose}
      />
      
      {/* Dialog container card (capped at max-width 320px per Visual Guidelines) */}
      <div className="relative bg-app-surface w-full max-w-[320px] rounded-3xl p-6 shadow-xl border border-gray-200/50 animate-scaleUp select-none">
        <h3 className="text-xl font-extrabold text-app-text mb-3 text-center">
          {title}
        </h3>
        
        <div className="text-app-text-muted text-sm text-center mb-6 leading-relaxed">
          {children}
        </div>

        {/* Action buttons (side-by-side) */}
        <div className="flex gap-3 justify-center">
          {cancelText && onClose && (
            <button
              onClick={onClose}
              className="flex-1 py-2 px-4 border border-gray-300 rounded-full font-bold text-sm text-app-text hover:bg-gray-100 transition active:scale-95 btn-tactile"
            >
              {cancelText}
            </button>
          )}
          {confirmText && onConfirm && (
            <button
              onClick={onConfirm}
              className={`flex-1 py-2 px-4 rounded-full font-bold text-sm shadow-sm hover:opacity-90 transition active:scale-95 btn-tactile ${confirmButtonClass}`}
            >
              {confirmText}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
