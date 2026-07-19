import React from 'react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error';
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success' }) => {
  const bgColor = type === 'success' ? 'bg-emerald-500 border-emerald-600' : 'bg-rose-500 border-rose-600';
  
  return (
    <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 text-white px-6 py-3 rounded-full font-extrabold text-sm shadow-lg border flex items-center gap-2 animate-bounce ${bgColor}`}>
      <span>{type === 'success' ? '✨' : '⚠️'}</span>
      <span>{message}</span>
    </div>
  );
};
