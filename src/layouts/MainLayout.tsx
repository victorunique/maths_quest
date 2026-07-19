import React, { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useSettings } from '../context/SettingsContext';

// ----------------------------------------------------
// Error Boundary Class Component
// ----------------------------------------------------
interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTextEN: string;
  fallbackTextGA: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class LayoutErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught layout error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center p-8 bg-app-surface rounded-2xl shadow-md text-center my-12 mx-auto max-w-md">
          <span className="text-6xl mb-4">🦉</span>
          <h2 className="text-2xl font-bold text-app-text mb-2">Oops! Something went wrong.</h2>
          <p className="text-app-text-muted mb-4">{this.props.fallbackTextEN}</p>
          <hr className="w-full my-4 border-gray-200" />
          <h2 className="text-2xl font-bold text-app-text mb-2">Óbh ó! Tharla earráid.</h2>
          <p className="text-app-text-muted mb-6">{this.props.fallbackTextGA}</p>
          <button 
            className="px-6 py-2 bg-brand-primary text-white rounded-full font-bold shadow-md hover:opacity-90 active:translate-y-1 transition"
            onClick={() => window.location.reload()}
          >
            Reload / Atosaigh
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// ----------------------------------------------------
// Main Layout Component
// ----------------------------------------------------
export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activeProfile, selectProfile } = useProfile();
  const { t } = useSettings();
  const navigate = useNavigate();
  const location = useLocation();

  // Hide header details if on profile selection screen
  const isProfileSelectPage = location.pathname === '/profiles';
  const isGameplayPage = location.pathname === '/gameplay';

  const handleLogout = () => {
    if (isGameplayPage) {
      if (!window.confirm(t('quitConfirm'))) return;
    }
    selectProfile(null);
    navigate('/profiles');
  };

  return (
    <LayoutErrorBoundary 
      fallbackTextEN="We had trouble rendering the application hub. Please reload the page."
      fallbackTextGA="Bhí deacracht againn an mol a thaispeáint. Athlódáil an leathanach le do thoil."
    >
      {/* Header bar */}
      <header className="flex items-center justify-between py-4 border-b border-gray-200/50 mb-6 select-none">
        <Link 
          to={isGameplayPage ? '#' : '/'} 
          className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-brand-primary"
          onClick={(e) => {
            if (isGameplayPage) {
              e.preventDefault();
              alert(t('quitConfirm'));
            }
          }}
        >
          <span>🦉</span>
          <span className="hidden sm:inline font-black text-app-text">{t('appName')}</span>
        </Link>

        {activeProfile && !isProfileSelectPage && (
          <div className="flex items-center gap-4">
            {/* Streak count */}
            <div 
              className="flex items-center gap-1 font-extrabold text-lg text-orange-500 bg-orange-50 px-3 py-1 rounded-full border border-orange-200"
              title={`${t('streak')}: ${activeProfile.streak}`}
            >
              <span>🔥</span>
              <span>{activeProfile.streak}</span>
            </div>

            {/* Stars Balance */}
            <div 
              className="flex items-center gap-1 font-extrabold text-lg text-amber-500 bg-amber-50 px-3 py-1 rounded-full border border-amber-200"
              title={`${t('stars')}: ${activeProfile.stars}`}
            >
              <span>⭐</span>
              <span>{Math.round(activeProfile.stars * 10) / 10}</span>
            </div>

            {/* Avatar Profile Link/Button */}
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 hover:opacity-85 active:scale-95 transition"
              aria-label="Profile options"
            >
              <div className="w-10 h-10 rounded-full border-2 border-brand-primary bg-app-bg flex items-center justify-center text-2xl shadow-sm">
                {activeProfile.id === 'guest' ? '👤' : (activeProfile.avatar === 'bear' ? '🐻' : activeProfile.avatar === 'owl' ? '🦉' : activeProfile.avatar === 'fox' ? '🦊' : '🚀')}
              </div>
              <span className="hidden md:inline font-bold text-app-text text-sm max-w-20 truncate">
                {activeProfile.nickname}
              </span>
            </button>
          </div>
        )}
      </header>

      {/* Main app panel */}
      <main className="flex-1 flex flex-col justify-start relative select-none">
        {children}
      </main>

      {/* Footer information */}
      <footer className="text-center py-6 mt-12 border-t border-gray-200/50 text-xs text-app-text-muted">
        <p>© {new Date().getFullYear()} Maths Quest. Mapped to Irish Primary Mathematics Curriculum.</p>
      </footer>
    </LayoutErrorBoundary>
  );
};
