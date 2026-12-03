import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  Gamepad2,
  GraduationCap,
  Info,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import {
  EDUCATION_LEVELS,
  HOBBY_OPTIONS,
  LANGUAGE_OPTIONS,
  SUBJECT_OPTIONS,
  WELCOME_HERO_IMAGE,
} from '../data/onboardingData';
import {
  AppScreen,
  EducationLevel,
  HobbyId,
  LanguageCode,
  SubjectId,
  UserProfile,
} from '../types/futurequest';

interface OnboardingFlowProps {
  screen:
    | 'welcome'
    | 'onboarding_registration'
    | 'onboarding_language'
    | 'onboarding_subjects'
    | 'onboarding_hobbies';
  profile: UserProfile;
  onUpdateProfile: (partial: Partial<UserProfile>) => void;
  onNavigate: (screen: AppScreen) => void;
  onCompleteOnboarding: () => void;
  onLoadRiyaDemo: () => void;
}

export function OnboardingFlow({
  screen,
  profile,
  onUpdateProfile,
  onNavigate,
  onCompleteOnboarding,
  onLoadRiyaDemo,
}: OnboardingFlowProps) {
  const [nameWarning, setNameWarning] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const stepNumber =
    screen === 'onboarding_registration'
      ? 1
      : screen === 'onboarding_language'
        ? 2
        : screen === 'onboarding_subjects'
          ? 3
          : screen === 'onboarding_hobbies'
            ? 4
            : 0;

  if (screen === 'welcome') {
    return (
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-900 via-sky-900 to-slate-900 text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
            <p className="text-sm font-semibold text-amber-300 tracking-wide">
              Explore before you choose
            </p>
            <h1 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              FutureQuest AI
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-sky-100 max-w-xl">
              Discover subjects, activities, and careers that you may enjoy. You can
              explore every option—your choices do not decide your future.
            </p>

            <div className="mt-6 bg-white/10 border border-white/20 rounded-2xl p-4 text-sm text-sky-50 leading-relaxed max-w-xl">
              Built for Class 10 explorers, Diploma, and B.Tech students: play interactive stream games, read senior stories, compare colleges, find hackathon venues by location, check safe internships, and talk with FutureGuide AI.
            </div>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('onboarding_registration')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors cursor-pointer min-h-[48px] focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onLoadRiyaDemo}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/25 rounded-xl transition-colors cursor-pointer min-h-[48px] focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Try Sample Profile (Riya)</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex min-h-[260px]">
            {!heroImgFailed ? (
              <img
                src={WELCOME_HERO_IMAGE}
                alt="Students after Class 10 exploring science, sketches, plants, and computers together at a sunlit table"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-indigo-800/60 flex flex-col items-center justify-center p-8 text-center">
                <Sparkles className="w-10 h-10 text-amber-300 mb-3" />
                <p className="font-semibold text-white">Explore at your own pace</p>
              </div>
            )}
          </div>
        </div>

        <section
          aria-label="What you can explore in FutureQuest AI"
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <button
            type="button"
            onClick={() => onNavigate('missions_hub')}
            className="text-left bg-white border border-slate-200 hover:border-orange-400 rounded-2xl p-5 transition-colors cursor-pointer"
          >
            <Gamepad2 className="w-6 h-6 text-orange-600" />
            <p className="mt-3 text-base font-bold text-slate-900">
              5 Interactive Games
            </p>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Simulate a day in different streams, bust myths, build bridges, and run a stall.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('campus_hub')}
            className="text-left bg-white border border-slate-200 hover:border-amber-400 rounded-2xl p-5 transition-colors cursor-pointer"
          >
            <GraduationCap className="w-6 h-6 text-amber-700" />
            <p className="mt-3 text-base font-bold text-slate-900">
              Senior Experiences
            </p>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Read what B.Tech, Diploma, and degree seniors say about real stream life.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('campus_hub')}
            className="text-left bg-white border border-slate-200 hover:border-emerald-400 rounded-2xl p-5 transition-colors cursor-pointer"
          >
            <Briefcase className="w-6 h-6 text-emerald-700" />
            <p className="mt-3 text-base font-bold text-slate-900">
              Hackathons, Colleges &amp; Internships
            </p>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Check hackathon venues by location, student college reviews, and reliable internships.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('futureguide')}
            className="text-left bg-white border border-slate-200 hover:border-indigo-400 rounded-2xl p-5 transition-colors cursor-pointer"
          >
            <Sparkles className="w-6 h-6 text-indigo-700" />
            <p className="mt-3 text-base font-bold text-slate-900">
              FutureGuide AI
            </p>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Ask any question in simple English with zero pressure or career labels.
            </p>
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs sm:text-sm text-slate-600 mb-2">
          <span className="font-semibold tabular-nums text-indigo-800">
            Step {stepNumber} of 4
          </span>
          <span className="tabular-nums">{stepNumber * 25}% completed</span>
        </div>
        <div
          className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={stepNumber * 25}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-gradient-to-r from-indigo-600 to-sky-600 transition-transform duration-200 origin-left"
            style={{ transform: `scaleX(${stepNumber / 4})` }}
          />
        </div>
      </div>

      {screen === 'onboarding_registration' && (
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Let&apos;s set up your exploration space
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            No real account, password, or phone number needed. You can use a nickname or try our demo profile.
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="student-name"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                First name or nickname
              </label>
              <input
                id="student-name"
                type="text"
                value={profile.name}
                onChange={(e) => {
                  setNameWarning('');
                  onUpdateProfile({ name: e.target.value, isDemoProfile: false });
                }}
                placeholder="e.g., Aarav, Ananya, or Explorer"
                className="w-full px-4 py-3 text-base text-slate-900 bg-white border border-slate-300 rounded-xl focus:border-indigo-700 focus:outline-2 focus:outline-indigo-700"
              />
              {nameWarning && (
                <p className="mt-1.5 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  {nameWarning}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="education-level"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Current education level
              </label>
              <select
                id="education-level"
                value={profile.educationLevel}
                onChange={(e) =>
                  onUpdateProfile({
                    educationLevel: e.target.value as EducationLevel,
                  })
                }
                className="w-full px-4 py-3 text-base text-slate-900 bg-white border border-slate-300 rounded-xl focus:border-indigo-700 focus:outline-2 focus:outline-indigo-700"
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
                htmlFor="optional-email"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Email <span className="font-normal text-slate-500">(Optional)</span>
              </label>
              <input
                id="optional-email"
                type="email"
                value={profile.email}
                onChange={(e) => onUpdateProfile({ email: e.target.value })}
                placeholder="Leave blank if you prefer"
                className="w-full px-4 py-3 text-base text-slate-900 bg-white border border-slate-300 rounded-xl focus:border-indigo-700 focus:outline-2 focus:outline-indigo-700"
              />
              <p className="mt-1.5 text-xs text-slate-500">
                Your details stay only inside this browser for this prototype.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('welcome')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer min-h-[44px]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={onLoadRiyaDemo}
                className="px-4 py-2.5 text-sm font-medium text-indigo-700 hover:bg-indigo-50 rounded-xl transition-colors cursor-pointer min-h-[44px]"
              >
                Use Demo Profile (Riya)
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                if (!profile.name.trim()) {
                  onUpdateProfile({ name: 'Explorer', isDemoProfile: false });
                }
                onNavigate('onboarding_language');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {screen === 'onboarding_language' && (
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Which language would you like to use?
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Choose your preference now. You can change this anytime in Settings.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {LANGUAGE_OPTIONS.map((lang) => {
              const selected = profile.language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() =>
                    onUpdateProfile({ language: lang.code as LanguageCode })
                  }
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer min-h-[76px] flex items-center justify-between gap-3 ${
                    selected
                      ? 'bg-indigo-50 border-indigo-700 text-slate-900'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <div>
                    <div className="font-semibold text-base">{lang.label}</div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      {lang.nativeLabel}
                    </div>
                  </div>
                  {selected && (
                    <span className="w-6 h-6 rounded-full bg-indigo-700 text-white flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {(() => {
            const activeLang = LANGUAGE_OPTIONS.find(
              (l) => l.code === profile.language
            );
            if (!activeLang) return null;
            return (
              <div
                className={`mt-5 p-4 rounded-xl border flex items-start gap-3 text-sm ${
                  activeLang.isFullySupported
                    ? 'bg-slate-50 border-slate-200 text-slate-700'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Language Support Note</p>
                  <p className="mt-0.5 leading-relaxed">
                    {activeLang.supportNote}
                  </p>
                </div>
              </div>
            );
          })()}

          <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('onboarding_registration')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('onboarding_subjects')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {screen === 'onboarding_subjects' && (
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Which subjects are you curious about?
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Select as many as you like. You do not have to be good at them yet—curiosity is enough!
          </p>

          <div className="mt-5">
            <button
              type="button"
              onClick={() =>
                onUpdateProfile({
                  exploreAllSubjects: !profile.exploreAllSubjects,
                  subjects: !profile.exploreAllSubjects ? [] : profile.subjects,
                })
              }
              className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                profile.exploreAllSubjects
                  ? 'bg-indigo-50 border-indigo-700 text-slate-900'
                  : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800'
              }`}
            >
              <div>
                <p className="font-semibold text-sm sm:text-base">
                  I want to explore all subjects
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Keep every door open and browse a mix of areas.
                </p>
              </div>
              {profile.exploreAllSubjects && (
                <span className="w-6 h-6 rounded-full bg-indigo-700 text-white flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4" />
                </span>
              )}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SUBJECT_OPTIONS.map((subj) => {
              const selected =
                !profile.exploreAllSubjects &&
                profile.subjects.includes(subj.id);
              const toggleSubject = () => {
                let nextSubjects: SubjectId[];
                if (subj.id === 'not_sure') {
                  nextSubjects = selected ? [] : ['not_sure'];
                } else {
                  const withoutNotSure = profile.subjects.filter(
                    (s) => s !== 'not_sure'
                  );
                  nextSubjects = selected
                    ? withoutNotSure.filter((s) => s !== subj.id)
                    : [...withoutNotSure, subj.id];
                }
                onUpdateProfile({
                  exploreAllSubjects: false,
                  subjects: nextSubjects,
                });
              };

              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={toggleSubject}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                    selected
                      ? 'bg-indigo-50 border-indigo-700 text-slate-900'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold text-base">{subj.label}</span>
                    <span
                      className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                        selected
                          ? 'bg-indigo-700 border-indigo-700 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {subj.description}
                  </p>
                  <p className="text-xs text-slate-500">{subj.plainExample}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('onboarding_language')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onUpdateProfile({
                    subjects: ['not_sure'],
                    exploreAllSubjects: false,
                  });
                  onNavigate('onboarding_hobbies');
                }}
                className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer min-h-[44px]"
              >
                Skip for now
              </button>
              <button
                type="button"
                onClick={() => onNavigate('onboarding_hobbies')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {screen === 'onboarding_hobbies' && (
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            What do you enjoy doing?
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Pick anything that sounds fun in your free time, or skip if you are still discovering.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {HOBBY_OPTIONS.map((hobby) => {
              const selected = profile.hobbies.includes(hobby.id);
              const toggleHobby = () => {
                let next: HobbyId[];
                if (hobby.id === 'still_discovering') {
                  next = selected ? [] : ['still_discovering'];
                } else {
                  const withoutDiscovering = profile.hobbies.filter(
                    (h) => h !== 'still_discovering'
                  );
                  next = selected
                    ? withoutDiscovering.filter((h) => h !== hobby.id)
                    : [...withoutDiscovering, hobby.id];
                }
                onUpdateProfile({ hobbies: next });
              };

              return (
                <button
                  key={hobby.id}
                  type="button"
                  onClick={toggleHobby}
                  className={`text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 min-h-[48px] ${
                    selected
                      ? 'bg-indigo-50 border-indigo-700 text-slate-900 font-medium'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <span className="text-sm">{hobby.label}</span>
                  <span
                    className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                      selected
                        ? 'bg-indigo-700 border-indigo-700 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {selected && <Check className="w-3.5 h-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <label
              htmlFor="other-hobbies"
              className="block text-sm font-semibold text-slate-800 mb-1.5"
            >
              Anything else you enjoy?{' '}
              <span className="font-normal text-slate-500">(Optional)</span>
            </label>
            <input
              id="other-hobbies"
              type="text"
              value={profile.otherHobbyNote}
              onChange={(e) =>
                onUpdateProfile({ otherHobbyNote: e.target.value })
              }
              placeholder="e.g., cooking, photography, gardening, repairing bicycles..."
              className="w-full px-4 py-3 text-sm sm:text-base text-slate-900 bg-white border border-slate-300 rounded-xl focus:border-indigo-700 focus:outline-2 focus:outline-indigo-700"
            />
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('onboarding_subjects')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onCompleteOnboarding}
                className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer min-h-[44px]"
              >
                Skip
              </button>
              <button
                type="button"
                onClick={onCompleteOnboarding}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
              >
                <span>See My Starting Points</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
