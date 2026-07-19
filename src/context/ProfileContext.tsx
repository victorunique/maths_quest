import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Profile, Stage, ArithmeticQuestion, SessionHistoryEntry, ProfileHistoryStore, ProfileContextType } from '../types';
import { loadProfiles, saveProfiles, loadHistory, saveHistory, loadStatistics, saveStatistics } from '../storage/storageApi';
import { applyTheme } from '../theme/themeManager';
import { generateUuid } from '../utils/uuid';
import { validateStreak, pruneHistory } from '../storage/backup';
import { aggregateSession } from '../statistics/aggregator';
import { INITIAL_ACHIEVEMENTS } from '../constants/defaults';

const ProfileContext = createContext<ProfileContextType | null>(null);

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profiles, setProfiles] = useState<Profile[]>(() => loadProfiles());
  const [activeProfile, setActiveProfile] = useState<Profile | null>(null);
  const [guestProfile, setGuestProfile] = useState<Profile | null>(null);
  const [unlockedToast, setUnlockedToast] = useState<{ title: string; reward: number; icon: string } | null>(null);

  // Sync profiles to LocalStorage on updates
  useEffect(() => {
    saveProfiles(profiles);
  }, [profiles]);

  const selectProfile = (profileId: string | null) => {
    if (profileId === 'guest') {
      const guest: Profile = {
        id: 'guest',
        nickname: 'Guest',
        avatar: 'bear',
        theme: 'classic',
        streak: 0,
        bestStreak: 0,
        stars: 0,
        totalStarsEarned: 0,
        unlockedAvatars: ['bear'],
        unlockedThemes: ['classic'],
        achievements: [],
        lastPracticeDate: null,
        createdDate: new Date().toISOString()
      };
      setGuestProfile(guest);
      setActiveProfile(guest);
      applyTheme('classic');
    } else if (profileId) {
      const profile = profiles.find(p => p.id === profileId) || null;
      setActiveProfile(profile);
      setGuestProfile(null);
      if (profile) {
        applyTheme(profile.theme);
      }
    } else {
      setActiveProfile(null);
      setGuestProfile(null);
    }
  };

  const createProfile = (nickname: string, avatar: string, theme: string) => {
    const cleanName = nickname.trim();
    if (!cleanName) {
      return { success: false, error: 'Nickname cannot be empty' };
    }
    if (cleanName.length > 12) {
      return { success: false, error: 'Nickname too long' };
    }
    const nameExists = profiles.some(p => p.nickname.toLowerCase() === cleanName.toLowerCase());
    if (nameExists) {
      return { success: false, error: 'Nickname already exists' };
    }

    const newProfile: Profile = {
      id: generateUuid(),
      nickname: cleanName,
      avatar,
      theme,
      streak: 0,
      bestStreak: 0,
      stars: 0,
      totalStarsEarned: 0,
      unlockedAvatars: ['bear', avatar].filter((v, i, a) => a.indexOf(v) === i),
      unlockedThemes: ['classic', theme].filter((v, i, a) => a.indexOf(v) === i),
      achievements: INITIAL_ACHIEVEMENTS.map(ach => ({ ...ach })),
      lastPracticeDate: null,
      createdDate: new Date().toISOString()
    };

    setProfiles(prev => [...prev, newProfile]);
    return { success: true };
  };

  const deleteProfile = (profileId: string) => {
    setProfiles(prev => prev.filter(p => p.id !== profileId));
    if (activeProfile?.id === profileId) {
      setActiveProfile(null);
    }
    // Clean up profile specific keys
    localStorage.removeItem(`maths_app_history_${profileId}`);
    
    // Clean up statistics entry
    const stats = loadStatistics();
    if (stats.profiles[profileId]) {
      delete stats.profiles[profileId];
      saveStatistics(stats);
    }
  };

  const updateActiveProfile = (updates: Partial<Profile>) => {
    if (!activeProfile) return;
    const updated = { ...activeProfile, ...updates };
    setActiveProfile(updated);

    if (activeProfile.id !== 'guest') {
      setProfiles(prev => prev.map(p => p.id === updated.id ? updated : p));
    } else {
      setGuestProfile(updated);
    }
  };

  const addStars = (amount: number) => {
    if (!activeProfile) return;
    updateActiveProfile({
      stars: activeProfile.stars + amount,
      totalStarsEarned: activeProfile.totalStarsEarned + amount
    });
  };

  const clearUnlockedToast = () => setUnlockedToast(null);

  /**
   * Completes a practice session, aggregates metrics, checks achievements, and updates stats/history.
   */
  const completePracticeSession = (
    mode: 'focus' | 'blitz',
    stage: Stage,
    score: number,
    durationSeconds: number,
    questions: ArithmeticQuestion[],
    starsEarned: number
  ) => {
    if (!activeProfile) return;

    // Ephemeral guest profiles do not save state
    if (activeProfile.id === 'guest') {
      updateActiveProfile({
        stars: activeProfile.stars + starsEarned,
        totalStarsEarned: activeProfile.totalStarsEarned + starsEarned
      });
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];

    // 1. Calculate new streak (BR-1)
    const { streak: newStreak } = validateStreak(activeProfile.lastPracticeDate, todayStr, activeProfile.streak);
    const newBestStreak = Math.max(activeProfile.bestStreak, newStreak);

    // 2. Append history entry with 30-session pruning limit
    const historyStore = loadHistory(activeProfile.id);
    const newSession: SessionHistoryEntry = {
      sessionId: generateUuid(),
      mode,
      stage,
      timestamp: new Date().toISOString(),
      durationSeconds,
      score,
      totalQuestions: questions.length,
      starsEarned,
      questions
    };

    historyStore.sessions = pruneHistory([newSession, ...historyStore.sessions]);
    saveHistory(activeProfile.id, historyStore);

    // 3. Aggregate statistics
    const statsStore = loadStatistics();
    const currentStats = statsStore.profiles[activeProfile.id] || {
      totalQuestionsSolved: 0,
      totalCorrectAnswers: 0,
      overallAccuracy: 0,
      operatorBreakdown: {
        addition: { totalQuestions: 0, totalCorrect: 0 },
        subtraction: { totalQuestions: 0, totalCorrect: 0 },
        multiplication: { totalQuestions: 0, totalCorrect: 0 },
        division: { totalQuestions: 0, totalCorrect: 0 },
        indices: { totalQuestions: 0, totalCorrect: 0 },
        bomdas: { totalQuestions: 0, totalCorrect: 0 }
      },
      activityHeatmap: {}
    };

    const updatedStats = aggregateSession(currentStats, newSession);
    statsStore.profiles[activeProfile.id] = updatedStats;
    saveStatistics(statsStore);

    // 4. Achievement verification (PR-12.1–PR-12.5)
    let bonusStars = 0;
    const currentAchievements = [...activeProfile.achievements];
    const unlockedList: string[] = [];

    // Achievement Definitions & Conditions
    const checkAchievement = (id: string, condition: boolean, title: string, reward: number, icon: string) => {
      const idx = currentAchievements.findIndex(a => a.achievementId === id);
      if (idx !== -1 && currentAchievements[idx].unlockedDate === null && condition) {
        currentAchievements[idx].unlockedDate = new Date().toISOString();
        bonusStars += reward;
        unlockedList.push(id);
        // Set most recent unlock to show toast
        setUnlockedToast({ title, reward, icon });
      }
    };

    // Evaluate each achievement milestone
    checkAchievement('first_steps', updatedStats.totalCorrectAnswers >= 1, 'First Steps', 5, '🏁');
    checkAchievement('century', updatedStats.totalQuestionsSolved >= 100, 'Century Solver', 20, '💯');
    checkAchievement('millennium', updatedStats.totalQuestionsSolved >= 1000, 'Millennium Legend', 50, '👑');
    checkAchievement('perfect_focus', mode === 'focus' && score === 10, 'Perfect Focus', 15, '🎯');
    checkAchievement('blitz_master', mode === 'blitz' && score >= 20, 'Blitz Master', 20, '⚡');
    checkAchievement('division_hero', updatedStats.operatorBreakdown.division.totalCorrect >= 50, 'Division Hero', 15, '➗');
    checkAchievement('square_genius', updatedStats.operatorBreakdown.indices.totalCorrect >= 30, 'Square Genius', 15, '🧮');
    checkAchievement('week_warrior', newStreak >= 7, 'Week Warrior', 25, '🔥');
    checkAchievement('monthly_champion', newStreak >= 30, 'Monthly Champion', 50, '🏆');
    
    // star_collector checks lifetime total stars earned
    const newTotalStarsEarned = activeProfile.totalStarsEarned + starsEarned;
    checkAchievement('star_collector', newTotalStarsEarned >= 100, 'Star Collector', 10, '⭐');
    
    // theme_collector checks unlockedThemes count
    checkAchievement('theme_collector', activeProfile.unlockedThemes.length >= 6, 'Theme Collector', 30, '🎨');

    // 5. Update Profile Fields
    updateActiveProfile({
      streak: newStreak,
      bestStreak: newBestStreak,
      stars: activeProfile.stars + starsEarned + bonusStars,
      totalStarsEarned: newTotalStarsEarned + bonusStars,
      achievements: currentAchievements,
      lastPracticeDate: todayStr
    });
  };

  return (
    <ProfileContext.Provider value={{
      profiles,
      activeProfile,
      guestProfile,
      unlockedToast,
      clearUnlockedToast,
      selectProfile,
      createProfile,
      deleteProfile,
      updateActiveProfile,
      addStars,
      completePracticeSession
    }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) throw new Error('useProfile must be used within ProfileProvider');
  return context;
};
