import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useSettings } from '../context/SettingsContext';
import { ProfileCard } from '../components/ProfileCard';
import { DEFAULT_AVATARS } from '../constants/shop';
import { THEMES } from '../constants/themes';

export const ProfileSelectorPage: React.FC = () => {
  const { 
    profiles, 
    selectProfile, 
    createProfile, 
    deleteProfile, 
    updateActiveProfile 
  } = useProfile();
  
  const { t } = useSettings();
  const navigate = useNavigate();

  // Modal control states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editProfileId, setEditProfileId] = useState<string | null>(null);
  const [nickname, setNickname] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('bear');
  const [selectedTheme, setSelectedTheme] = useState('classic');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSelectProfile = (id: string) => {
    selectProfile(id);
    navigate('/');
  };

  const handleGuestMode = () => {
    selectProfile('guest');
    navigate('/');
  };

  const openCreateModal = () => {
    setEditProfileId(null);
    setNickname('');
    setSelectedAvatar('bear');
    setSelectedTheme('classic');
    setFormError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent selecting the profile
    const profile = profiles.find(p => p.id === id);
    if (!profile) return;

    setEditProfileId(id);
    setNickname(profile.nickname);
    setSelectedAvatar(profile.avatar);
    setSelectedTheme(profile.theme);
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleSaveProfile = () => {
    const cleanName = nickname.trim();
    if (!cleanName) {
      setFormError(t('nameEmpty'));
      return;
    }

    if (editProfileId) {
      // Edit mode: check duplicates except self
      const dup = profiles.some(p => p.id !== editProfileId && p.nickname.toLowerCase() === cleanName.toLowerCase());
      if (dup) {
        setFormError(t('profileNameExists'));
        return;
      }
      
      const profile = profiles.find(p => p.id === editProfileId);
      if (profile) {
        // Update local state
        const unlockedAvatars = [...profile.unlockedAvatars];
        if (!unlockedAvatars.includes(selectedAvatar)) unlockedAvatars.push(selectedAvatar);
        const unlockedThemes = [...profile.unlockedThemes];
        if (!unlockedThemes.includes(selectedTheme)) unlockedThemes.push(selectedTheme);
        // Update profile
        // This will update local storage and context state
        // To be safe, call updateActiveProfile if editing the active one
        profiles.forEach((p, idx) => {
          if (p.id === editProfileId) {
            profiles[idx].nickname = cleanName;
            profiles[idx].avatar = selectedAvatar;
            profiles[idx].theme = selectedTheme;
            profiles[idx].unlockedAvatars = unlockedAvatars;
            profiles[idx].unlockedThemes = unlockedThemes;
          }
        });
        
        // Force state update to trigger save
        updateActiveProfile({});
      }
      setIsModalOpen(false);
      window.location.reload(); // Quick refresh to sync profiles list
    } else {
      // Create mode
      const res = createProfile(cleanName, selectedAvatar, selectedTheme);
      if (res.success) {
        setIsModalOpen(false);
      } else {
        setFormError(res.error || 'Failed to create profile');
      }
    }
  };

  const handleDeleteProfile = () => {
    if (!editProfileId) return;
    if (window.confirm(t('confirmDelete'))) {
      deleteProfile(editProfileId);
      setIsModalOpen(false);
    }
  };

  // Block nickname length at 12 characters (FTC-PROFILE-04)
  const handleNicknameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val.length <= 12) {
      setNickname(val);
      setFormError(null);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-8 w-full max-w-2xl mx-auto select-none">
      {/* Title */}
      <h1 className="text-3xl font-black text-app-text tracking-tight text-center">
        {t('appName')}
      </h1>

      {/* Profile grid container */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 justify-center w-full">
        {profiles.map(p => (
          <div key={p.id} className="flex justify-center">
            <ProfileCard 
              profile={p} 
              onSelect={handleSelectProfile} 
              onEdit={openEditModal}
            />
          </div>
        ))}

        {/* Add Profile button card (PR-1.1: max 6 profiles) */}
        {profiles.length < 6 && (
          <div className="flex justify-center">
            <button
              onClick={openCreateModal}
              aria-label="Add new profile card"
              className="w-full max-w-[220px] h-[202px] bg-app-surface border-2 border-dashed border-gray-300 hover:border-brand-primary rounded-3xl flex flex-col items-center justify-center gap-3 hover:scale-105 transition duration-200 shadow-sm hover:shadow-md cursor-pointer text-app-text-muted hover:text-brand-primary font-bold btn-tactile"
            >
              <span className="text-4xl">➕</span>
              <span className="text-sm">{t('addProfile')}</span>
            </button>
          </div>
        )}
      </div>

      {/* Guest Mode Action */}
      <div className="mt-8">
        <button
          onClick={handleGuestMode}
          className="px-8 py-3 bg-white border-2 border-brand-primary text-brand-primary font-extrabold text-sm sm:text-base rounded-full shadow-sm hover:bg-brand-primary/5 transition active:scale-95 btn-tactile"
        >
          👤 {t('guestMode')}
        </button>
      </div>

      {/* Profile Form Modal (Overlay backdrop-blur) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-md" 
            onClick={() => setIsModalOpen(false)}
          />

          <div className="relative bg-app-surface w-full max-w-[340px] rounded-[32px] p-6 shadow-2xl border border-gray-200/50 animate-scaleUp">
            <h3 className="text-xl font-extrabold text-app-text mb-4 text-center">
              {editProfileId ? t('editProfile') : t('createProfile')}
            </h3>

            <div className="flex flex-col gap-4 mb-6">
              {/* Nickname input */}
              <div className="flex flex-col gap-1 text-left">
                <label className="text-xs font-black text-app-text-muted uppercase">
                  {t('nickname')}
                </label>
                <input
                  type="text"
                  value={nickname}
                  onChange={handleNicknameChange}
                  placeholder="e.g. Fiona"
                  className="w-full px-4 py-2 bg-app-bg border border-gray-200 rounded-full font-bold text-sm text-app-text focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                />
                {formError && (
                  <span className="text-[10px] font-bold text-rose-500 mt-1 pl-2">
                    ⚠️ {formError}
                  </span>
                )}
              </div>

              {/* Avatar Selection */}
              <div className="flex flex-col gap-1 text-left">
                <label className="text-xs font-black text-app-text-muted uppercase mb-1">
                  {t('avatar')}
                </label>
                <div className="flex gap-3 justify-center">
                  {DEFAULT_AVATARS.map(av => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => setSelectedAvatar(av.id)}
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl border transition ${
                        selectedAvatar === av.id 
                          ? 'border-brand-primary bg-brand-primary/10 scale-110 shadow-sm' 
                          : 'border-gray-200 bg-white opacity-70'
                      }`}
                    >
                      {av.icon}
                    </button>
                  ))}
                  {editProfileId && profiles.find(p => p.id === editProfileId)?.unlockedAvatars.includes('astronaut') && (
                    <button
                      type="button"
                      onClick={() => setSelectedAvatar('astronaut')}
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl border transition ${
                        selectedAvatar === 'astronaut' 
                          ? 'border-brand-primary bg-brand-primary/10 scale-110 shadow-sm' 
                          : 'border-gray-200 bg-white opacity-70'
                      }`}
                    >
                      🚀
                    </button>
                  )}
                </div>
              </div>

              {/* Theme Selection swatches */}
              <div className="flex flex-col gap-1 text-left">
                <label className="text-xs font-black text-app-text-muted uppercase mb-1">
                  {t('theme')}
                </label>
                <div className="flex gap-2.5 justify-center flex-wrap">
                  {Object.keys(THEMES).slice(0, 4).map(thKey => (
                    <button
                      key={thKey}
                      type="button"
                      onClick={() => setSelectedTheme(thKey)}
                      style={{ backgroundColor: THEMES[thKey]['--bg-app'] }}
                      className={`w-8 h-8 rounded-full border transition ${
                        selectedTheme === thKey 
                          ? 'border-brand-primary ring-2 ring-brand-primary/20 scale-110 shadow-sm' 
                          : 'border-gray-200 opacity-80'
                      }`}
                      title={thKey}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2">
              <button
                onClick={handleSaveProfile}
                className="w-full py-2.5 bg-brand-primary text-white font-extrabold text-sm rounded-full shadow-sm hover:opacity-90 transition active:scale-95 btn-tactile"
              >
                {t('save')}
              </button>
              
              {editProfileId && (
                <button
                  onClick={handleDeleteProfile}
                  className="w-full py-2.5 bg-rose-50 border border-rose-200 text-rose-500 font-extrabold text-sm rounded-full hover:bg-rose-100/50 transition active:scale-95 btn-tactile"
                >
                  {t('delete')}
                </button>
              )}

              <button
                onClick={() => setIsModalOpen(false)}
                className="w-full py-2 border border-gray-300 text-app-text-muted font-bold text-xs rounded-full hover:bg-gray-50 transition active:scale-95 btn-tactile"
              >
                {t('cancel')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
