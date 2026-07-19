import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameplay } from '../context/GameplayContext';
import { useSettings } from '../context/SettingsContext';
import { STAGES } from '../constants/stages';
import { StageCard } from '../components/StageCard';
import type { Stage, Operator, CustomModeDifficulty, CustomModeConstraints } from '../types';

export const StageSelectionPage: React.FC = () => {
  const { startSession } = useGameplay();
  const { t, settings } = useSettings();
  const navigate = useNavigate();

  // Mode and Stage states
  const [activeTab, setActiveTab] = useState<'focus' | 'blitz'>('focus');
  const [selectedStage, setSelectedStage] = useState<Stage>(1);

  // Custom Mode configurations states
  const [customOps, setCustomOps] = useState<Operator[]>(['addition']);
  const [minVal, setMinVal] = useState(0);
  const [maxVal, setMaxVal] = useState(20);
  const [allowNegatives, setAllowNegatives] = useState(false);
  const [allowDecimals, setAllowDecimals] = useState(false);
  const [allowRemainders, setAllowRemainders] = useState(false);
  const [allowIndices, setAllowIndices] = useState(false);
  const [customDifficulty, setCustomDifficulty] = useState<CustomModeDifficulty>('normal');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleStartQuest = () => {
    setValidationError(null);

    if (selectedStage === 0) {
      // Validate Custom Mode constraints
      if (customOps.length === 0) {
        setValidationError(t('selectAtLeastOneOperator'));
        return;
      }
      if (minVal > maxVal) {
        setValidationError('Min operand value cannot exceed Max value');
        return;
      }

      const constraints: CustomModeConstraints = {
        operators: customOps,
        minOperandValue: minVal,
        maxOperandValue: maxVal,
        allowNegatives,
        allowDecimals,
        allowRemainders,
        allowIndices,
        difficulty: customDifficulty
      };

      startSession(activeTab, 0, constraints);
    } else {
      startSession(activeTab, selectedStage);
    }

    navigate('/gameplay');
  };

  const handleToggleOperator = (op: Operator) => {
    if (customOps.includes(op)) {
      setCustomOps(prev => prev.filter(o => o !== op));
    } else {
      setCustomOps(prev => [...prev, op]);
    }
    setValidationError(null);
  };

  return (
    <div className="flex flex-col gap-6 w-full py-4 select-none max-w-2xl mx-auto animate-fadeIn">
      {/* Back to Hub Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/')} 
          className="w-10 h-10 bg-app-surface border border-gray-200/50 rounded-full flex items-center justify-center text-lg hover:bg-gray-100 transition active:scale-90 font-bold"
        >
          ←
        </button>
        <h2 className="text-2xl font-black text-app-text tracking-tight">
          {t('selectStage')}
        </h2>
      </div>

      {/* Focus vs Blitz Mode Tabs */}
      <div className="flex bg-gray-250 p-1.5 rounded-full border border-gray-200/30">
        <button
          onClick={() => setActiveTab('focus')}
          className={`flex-1 py-3 text-center font-black text-sm rounded-full transition ${
            activeTab === 'focus' 
              ? 'bg-brand-primary text-white shadow' 
              : 'text-app-text-muted hover:text-app-text'
          }`}
        >
          🎯 {t('focusMode')}
        </button>
        <button
          onClick={() => setActiveTab('blitz')}
          className={`flex-1 py-3 text-center font-black text-sm rounded-full transition ${
            activeTab === 'blitz' 
              ? 'bg-brand-primary text-white shadow' 
              : 'text-app-text-muted hover:text-app-text'
          }`}
        >
          ⚡ {t('blitzMode')}
        </button>
      </div>

      {/* Mode Descriptions */}
      <p className="text-app-text-muted text-xs sm:text-sm text-center font-semibold max-w-md mx-auto leading-relaxed">
        {activeTab === 'focus' ? t('focusDesc') : t('blitzDesc')}
      </p>

      {/* Grid of stages */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {STAGES.map(st => {
          const title = settings.language === 'ga' ? st.nameGA : st.nameEN;
          const levels = settings.language === 'ga' ? st.levelsGA : st.levelsEN;
          const topics = settings.language === 'ga' ? st.topicsGA : st.topicsEN;
          
          return (
            <StageCard
              key={st.stage}
              stage={st.stage}
              title={title}
              levels={levels}
              topics={topics}
              isSelected={selectedStage === st.stage}
              onSelect={() => setSelectedStage(st.stage)}
            />
          );
        })}

        {/* Custom Mode Stage Option Card */}
        <StageCard
          stage={0}
          title={t('customMode')}
          levels="Parent/Teacher custom setup"
          topics={["Custom ranges & operators", "Negatives & Decimals toggles"]}
          isSelected={selectedStage === 0}
          onSelect={() => setSelectedStage(0)}
        />
      </div>

      {/* Custom Configuration Panel (slides open if selectedStage === 0) */}
      {selectedStage === 0 && (
        <div className="bg-app-surface border-2 border-brand-primary rounded-3xl p-6 shadow-sm flex flex-col gap-6 animate-scaleUp">
          <h3 className="font-extrabold text-app-text text-base border-b border-gray-200/50 pb-2">
            ⚙️ {t('customModeConfig')}
          </h3>

          {/* Checklist of operators */}
          <div className="flex flex-col gap-2 text-left">
            <span className="text-xs font-black text-app-text-muted uppercase">
              {t('operators')}
            </span>
            <div className="flex flex-wrap gap-2">
              {(['addition', 'subtraction', 'multiplication', 'division', 'indices', 'bomdas'] as Operator[]).map(op => {
                const isChecked = customOps.includes(op);
                return (
                  <button
                    key={op}
                    type="button"
                    onClick={() => handleToggleOperator(op)}
                    className={`py-1.5 px-4 font-bold text-xs rounded-full border transition ${
                      isChecked
                        ? 'bg-brand-primary/10 border-brand-primary text-brand-primary scale-105'
                        : 'bg-white border-gray-200 text-app-text-muted'
                    }`}
                  >
                    {t(op)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Operand bounds range inputs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 flex flex-col gap-1 text-left">
              <label className="text-xs font-black text-app-text-muted uppercase">
                Min Value
              </label>
              <input
                type="number"
                value={minVal}
                onChange={(e) => setMinVal(parseInt(e.target.value) || 0)}
                className="w-full px-4 py-2 bg-app-bg border border-gray-200 rounded-full font-bold text-sm text-app-text focus:outline-none"
              />
            </div>
            <div className="flex-1 flex flex-col gap-1 text-left">
              <label className="text-xs font-black text-app-text-muted uppercase">
                Max Value
              </label>
              <input
                type="number"
                value={maxVal}
                onChange={(e) => setMaxVal(parseInt(e.target.value) || 0)}
                className="w-full px-4 py-2 bg-app-bg border border-gray-200 rounded-full font-bold text-sm text-app-text focus:outline-none"
              />
            </div>
          </div>

          {/* Difficulty selector (PRD Custom Mode addition) */}
          <div className="flex flex-col gap-2 text-left">
            <span className="text-xs font-black text-app-text-muted uppercase">
              {t('customDifficulty')}
            </span>
            <div className="flex bg-gray-200 p-1 rounded-full w-full justify-between">
              {([
                { key: 'easy' as const, label: t('difficultyEasy') },
                { key: 'normal' as const, label: t('difficultyNormal') },
                { key: 'hard' as const, label: t('difficultyHard') },
                { key: 'expert' as const, label: t('difficultyExpert') }
              ]).map(diff => (
                <button
                  key={diff.key}
                  type="button"
                  onClick={() => setCustomDifficulty(diff.key)}
                  className={`flex-1 py-1.5 text-center font-bold text-xs rounded-full transition ${
                    customDifficulty === diff.key
                      ? 'bg-brand-primary text-white shadow-sm'
                      : 'text-app-text-muted hover:text-app-text'
                  }`}
                >
                  {diff.label}
                </button>
              ))}
            </div>
          </div>

          {/* Option toggles */}
          <div className="grid grid-cols-2 gap-3 text-left">
            {[
              { key: 'allowNegatives', label: t('allowNegatives'), value: allowNegatives, setter: setAllowNegatives },
              { key: 'allowDecimals', label: t('allowDecimals'), value: allowDecimals, setter: setAllowDecimals },
              { key: 'allowRemainders', label: t('allowRemainders'), value: allowRemainders, setter: setAllowRemainders },
              { key: 'allowIndices', label: t('allowIndices'), value: allowIndices, setter: setAllowIndices }
            ].map(opt => (
              <div key={opt.key} className="flex justify-between items-center py-1">
                <span className="font-bold text-xs text-app-text">{opt.label}</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={opt.value}
                    onChange={(e) => opt.setter(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-primary" />
                </label>
              </div>
            ))}
          </div>

          {validationError && (
            <span className="text-xs font-bold text-rose-500 text-center block">
              ⚠️ {validationError}
            </span>
          )}
        </div>
      )}

      {/* Start Primary Action */}
      <div className="mt-4 flex justify-center">
        <button
          onClick={handleStartQuest}
          className="w-full sm:max-w-xs py-4 bg-brand-primary text-white font-extrabold text-sm sm:text-base rounded-full shadow-md shadow-brand-primary/10 hover:opacity-95 transition active:scale-95 btn-tactile"
        >
          🚀 {t('startQuest')}
        </button>
      </div>
    </div>
  );
};
