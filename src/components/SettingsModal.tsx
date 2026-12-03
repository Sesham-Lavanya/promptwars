import { Info, RotateCcw, UserCheck, X } from 'lucide-react';
import { useState } from 'react';
import { EDUCATION_LEVELS, LANGUAGE_OPTIONS } from '../data/onboardingData';
import {
  AppScreen,
  EducationLevel,
  LanguageCode,
  UserProfile,
} from '../types/futurequest';

interface SettingsModalProps {
  open: boolean;
  profile: UserProfile;
  onClose: () => void;
  onUpdateProfile: (partial: Partial<UserProfile>) => void;
  onEditOnboardingStep: (screen: AppScreen) => void;
  onLoadRiyaDemo: () => void;
  onResetProfile: () => void;
}

export function SettingsModal({
  open,
  profile,
  onClose,
  onUpdateProfile,
  onEditOnboardingStep,
  onLoadRiyaDemo,
  onResetProfile,
}: SettingsModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const selectedLanguage = LANGUAGE_OPTIONS.find(
    (l) => l.code === profile.language
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <h2 id="settings-title" className="text-xl font-bold text-slate-900">
            Settings &amp; Profile
          </h2>
          <button
            type="button"
            aria-label="Close settings"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-6">
          <div>
            <label
              htmlFor="settings-name"
              className="block text-sm font-semibold text-slate-800 mb-1.5"
            >
              First name or nickname
            </label>
            <input
              id="settings-name"
              type="text"
              value={profile.name}
              onChange={(e) =>
                onUpdateProfile({ name: e.target.value, isDemoProfile: false })
              }
              placeholder="Explorer"
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-xl focus:border-sky-700 focus:outline-2 focus:outline-sky-700"
            />
          </div>

          <div>
            <label
              htmlFor="settings-edu"
              className="block text-sm font-semibold text-slate-800 mb-1.5"
            >
              Current education level
            </label>
            <select
              id="settings-edu"
              value={profile.educationLevel}
              onChange={(e) =>
                onUpdateProfile({
                  educationLevel: e.target.value as EducationLevel,
                })
              }
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-xl focus:border-sky-700 focus:outline-2 focus:outline-sky-700"
            >
              {EDUCATION_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="settings-language"
              className="block text-sm font-semibold text-slate-800 mb-1.5"
            >
              Language preference
            </label>
            <select
              id="settings-language"
              value={profile.language}
              onChange={(e) =>
                onUpdateProfile({ language: e.target.value as LanguageCode })
              }
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-xl focus:border-sky-700 focus:outline-2 focus:outline-sky-700"
            >
              {LANGUAGE_OPTIONS.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label} ({lang.nativeLabel})
                </option>
              ))}
            </select>
            {selectedLanguage && (
              <div
                className={`mt-2.5 p-3 rounded-xl border text-xs flex items-start gap-2 ${
                  selectedLanguage.isFullySupported
                    ? 'bg-slate-50 border-slate-200 text-slate-600'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{selectedLanguage.supportNote}</span>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-2.5">
            <p className="text-sm font-semibold text-slate-800">
              Update your interests anytime
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEditOnboardingStep('onboarding_subjects');
                }}
                className="px-4 py-2 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer min-h-[40px]"
              >
                Edit Subjects
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEditOnboardingStep('onboarding_hobbies');
                }}
                className="px-4 py-2 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer min-h-[40px]"
              >
                Edit Hobbies
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-3">
            <p className="text-sm font-semibold text-slate-800">Demo Controls</p>
            <p className="text-xs text-slate-600">
              Your answers and Career Passport notes are saved only in this browser.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onLoadRiyaDemo();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg transition-colors cursor-pointer min-h-[40px]"
              >
                <UserCheck className="w-4 h-4" />
                <span>Load Sample Profile (Riya)</span>
              </button>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors cursor-pointer min-h-[40px]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Demo Profile</span>
                </button>
              ) : (
                <div className="w-full p-3 bg-rose-50 border border-rose-200 rounded-xl flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-rose-900">
                    Clear all saved progress in this browser?
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmReset(false);
                        onResetProfile();
                        onClose();
                      }}
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-rose-700 hover:bg-rose-800 rounded-lg cursor-pointer"
                    >
                      Yes, Reset
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
