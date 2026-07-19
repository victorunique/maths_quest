import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SettingsProvider } from './context/SettingsContext';
import { ProfileProvider, useProfile } from './context/ProfileContext';
import { GameplayProvider } from './context/GameplayContext';
import { MainLayout } from './layouts/MainLayout';

// Pages
import { ProfileSelectorPage } from './pages/ProfileSelectorPage';
import { DashboardPage } from './pages/DashboardPage';
import { StageSelectionPage } from './pages/StageSelectionPage';
import { GameplayPage } from './pages/GameplayPage';
import { ResultPage } from './pages/ResultPage';
import { WrongQuestionBookPage } from './pages/WrongQuestionBookPage';
import { StarShopPage } from './pages/StarShopPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { StatisticsPage } from './pages/StatisticsPage';
import { SettingsPage } from './pages/SettingsPage';

// A route guard component to redirect to profile selector if no profile is active
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activeProfile } = useProfile();
  if (!activeProfile) {
    return <Navigate to="/profiles" replace />;
  }
  return <>{children}</>;
};

// Global achievement unlock notification toast overlay (PR-12.5)
const GlobalAchievementToast: React.FC = () => {
  const { unlockedToast, clearUnlockedToast } = useProfile();

  useEffect(() => {
    if (unlockedToast) {
      const timer = setTimeout(() => {
        clearUnlockedToast();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [unlockedToast]);

  if (!unlockedToast) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-app-surface border-3 border-brand-primary p-4 rounded-2xl shadow-lg flex items-center gap-3 animate-bounce select-none pointer-events-none max-w-sm w-full mx-4">
      <span className="text-4xl">{unlockedToast.icon}</span>
      <div>
        <h4 className="font-extrabold text-app-text text-sm sm:text-base">Achievement Unlocked!</h4>
        <p className="font-bold text-brand-primary text-xs sm:text-sm">{unlockedToast.title}</p>
        <span className="text-xs text-app-text-muted">Earned +{unlockedToast.reward} ⭐</span>
      </div>
    </div>
  );
};

// Simple import wrapper for useEffect in GlobalAchievementToast
import { useEffect } from 'react';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public profiles selection route */}
      <Route path="/profiles" element={<ProfileSelectorPage />} />

      {/* Protected application routes */}
      <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
      <Route path="/select-stage" element={<ProtectedRoute><StageSelectionPage /></ProtectedRoute>} />
      <Route path="/gameplay" element={<ProtectedRoute><GameplayPage /></ProtectedRoute>} />
      <Route path="/results" element={<ProtectedRoute><ResultPage /></ProtectedRoute>} />
      <Route path="/wrong-questions" element={<ProtectedRoute><WrongQuestionBookPage /></ProtectedRoute>} />
      <Route path="/shop" element={<ProtectedRoute><StarShopPage /></ProtectedRoute>} />
      <Route path="/achievements" element={<ProtectedRoute><AchievementsPage /></ProtectedRoute>} />
      <Route path="/statistics" element={<ProtectedRoute><StatisticsPage /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />

      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <SettingsProvider>
      <ProfileProvider>
        <GameplayProvider>
          <HashRouter>
            <MainLayout>
              <AppRoutes />
              <GlobalAchievementToast />
            </MainLayout>
          </HashRouter>
        </GameplayProvider>
      </ProfileProvider>
    </SettingsProvider>
  );
};

export default App;
