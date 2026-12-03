import {
  ArrowRight,
  BookmarkPlus,
  Check,
  Compass,
  Gamepad2,
  GitBranch,
  Map as MapIcon,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useState } from 'react';
import {
  CAREER_ROADMAPS,
  getSuggestedRoadmapId,
} from '../data/roadmapData';
import {
  CampusTab,
  CareerPassportState,
  ExplorationAreaId,
  MissionId,
  RoadmapStageFocus,
  RoadmapTrackId,
  UserProfile,
} from '../types/futurequest';

interface RoadmapScreenProps {
  profile: UserProfile;
  passport: CareerPassportState;
  initialRoadmapId?: RoadmapTrackId | null;
  onSelectRoadmap: (id: RoadmapTrackId) => void;
  onToggleStep: (stepId: string) => void;
  onOpenArea: (areaId: ExplorationAreaId) => void;
  onStartMission: (missionId: MissionId) => void;
  onOpenCampusTab: (tab: CampusTab) => void;
  onAskAIWithPrompt: (question: string) => void;
  onSaveQuestionToPassport: (question: string) => void;
}

const STAGE_FOCUS_OPTIONS: { id: RoadmapStageFocus; label: string }[] = [
  { id: 'all', label: 'All Stages' },
  { id: 'after_10', label: 'After Class 10' },
  { id: 'class_11_12', label: 'Class 11–12 / Diploma' },
  { id: 'college_btech', label: 'College & B.Tech' },
];

function getDefaultStageFocus(level: UserProfile['educationLevel']): RoadmapStageFocus {
  if (level === 'B.Tech / Engineering Student') return 'college_btech';
  if (level === 'Class 11–12 Student' || level === 'Polytechnic / Diploma Student') {
    return 'class_11_12';
  }
  return 'all';
}

function getCampusTabLabel(tab: CampusTab): string {
  switch (tab) {
    case 'hackathons':
      return 'Find Hackathon Venues';
    case 'internships':
      return 'Check Safe Internships';
    case 'colleges':
      return 'Read College Voices';
    case 'seniors':
      return 'Read Senior Stories';
  }
}

export function RoadmapScreen({
  profile,
  passport,
  initialRoadmapId,
  onSelectRoadmap,
  onToggleStep,
  onOpenArea,
  onStartMission,
  onOpenCampusTab,
  onAskAIWithPrompt,
  onSaveQuestionToPassport,
}: RoadmapScreenProps) {
  const suggestedId = getSuggestedRoadmapId(profile);
  const currentId =
    initialRoadmapId || passport.activeRoadmapId || suggestedId;

  const activeRoadmap =
    CAREER_ROADMAPS.find((r) => r.id === currentId) ?? CAREER_ROADMAPS[0];

  const [stageFocus, setStageFocus] = useState<RoadmapStageFocus>(() =>
    getDefaultStageFocus(profile.educationLevel)
  );
  const [savedStepId, setSavedStepId] = useState<string | null>(null);

  const completedSet = new Set(passport.completedRoadmapSteps ?? []);
  const allSteps = activeRoadmap.phases.flatMap((p) => p.steps);
  const completedCount = allSteps.filter((s) => completedSet.has(s.id)).length;
  const totalCount = allSteps.length;
  const progressPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const visiblePhases = activeRoadmap.phases
    .map((phase) => ({
      ...phase,
      steps:
        stageFocus === 'all'
          ? phase.steps
          : phase.steps.filter((s) => s.stageTag === stageFocus),
    }))
    .filter((phase) => phase.steps.length > 0);

  const handleSaveReminder = (stepId: string, stepTitle: string) => {
    onSaveQuestionToPassport(
      `Roadmap step (${activeRoadmap.title}): ${stepTitle} — what should I check with a teacher or senior?`
    );
    setSavedStepId(stepId);
    window.setTimeout(() => setSavedStepId(null), 2500);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Header Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-sky-900 text-white p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-amber-300">
              Flexible Learning Roadmaps · {profile.educationLevel}
            </p>
            <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight [text-wrap:balance]">
              Step-by-Step Study &amp; Skill Roadmap
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-sky-100 leading-relaxed">
              See how curiosity after Class 10 connects to Class 11–12, Polytechnic, B.Tech projects, hackathons, and safe internships. Roadmaps are flexible guides—switch tracks anytime.
            </p>
          </div>

          <div className="bg-white/10 border border-white/15 rounded-2xl p-4 sm:p-5 shrink-0 min-w-[220px]">
            <p className="text-xs text-sky-100">Milestones tried in this track</p>
            <p className="mt-1 text-2xl font-bold font-mono tabular-nums">
              {completedCount} / {totalCount}
            </p>
            <div className="mt-2.5 h-2 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-amber-400 transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Track Selector + Stage Filter Toolbar */}
      <section
        aria-label="Choose roadmap track and stage"
        className="mt-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              1. Pick a Pathway to Explore
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Suggested for your profile:{' '}
              <button
                type="button"
                onClick={() => onSelectRoadmap(suggestedId)}
                className="font-semibold text-indigo-700 hover:text-indigo-900 underline underline-offset-2 cursor-pointer"
              >
                {CAREER_ROADMAPS.find((r) => r.id === suggestedId)?.title}
              </button>
            </p>
          </div>

          {/* Stage Focus Segmented Control */}
          <div
            role="group"
            aria-label="Filter by education stage"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl"
          >
            {STAGE_FOCUS_OPTIONS.map((opt) => {
              const active = stageFocus === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStageFocus(opt.id)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 8 Track Selection Grid */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CAREER_ROADMAPS.map((track) => {
            const isSelected = track.id === activeRoadmap.id;
            const trackSteps = track.phases.flatMap((p) => p.steps);
            const trackDone = trackSteps.filter((s) =>
              completedSet.has(s.id)
            ).length;

            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onSelectRoadmap(track.id)}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between min-h-[92px] focus-visible:outline-2 focus-visible:outline-indigo-700 ${
                  isSelected
                    ? 'bg-indigo-50 border-indigo-700 text-slate-900'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800'
                }`}
              >
                <div>
                  <p className="text-xs text-slate-500 font-mono tabular-nums">
                    {trackDone}/{trackSteps.length} tried
                    {track.id === suggestedId ? ' · Suggested' : ''}
                  </p>
                  <p className="mt-1 text-sm font-bold leading-snug text-slate-900">
                    {track.title.replace(' Roadmap', '')}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Roadmap Summary & Two-Column Timeline */}
      <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Info Rail */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700">
              <MapIcon className="w-4 h-4 shrink-0" />
              <span>Active Roadmap</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-slate-900 [text-wrap:balance]">
              {activeRoadmap.title}
            </h2>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed">
              {activeRoadmap.overview}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <h3 className="text-xs font-bold text-slate-900">
              Who usually starts here
            </h3>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              {activeRoadmap.whoIsThisFor}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
              <GitBranch className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Can I switch later?</span>
            </div>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              {activeRoadmap.switchFlexibilityNote}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => onOpenArea(activeRoadmap.areaId)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Subject Area Guide</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onAskAIWithPrompt(
                  `Walk me through the "${activeRoadmap.title}" based on my current stage (${profile.educationLevel}). What small step should I try this week?`
                )
              }
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Ask FutureGuide AI About This Path</span>
            </button>
          </div>
        </aside>

        {/* Right Interactive Phase & Milestone Steps */}
        <div className="lg:col-span-8 space-y-6">
          {visiblePhases.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 text-sm text-slate-600">
              <p>
                No milestones match that stage filter in this roadmap. Switch back to{' '}
                <button
                  type="button"
                  onClick={() => setStageFocus('all')}
                  className="font-semibold text-indigo-700 underline cursor-pointer"
                >
                  All Stages
                </button>{' '}
                to see the complete journey.
              </p>
            </div>
          ) : (
            visiblePhases.map((phase) => (
              <div
                key={phase.id}
                className="bg-white border border-slate-200 rounded-2xl p-6"
              >
                <div className="pb-4 border-b border-slate-200">
                  <p className="text-xs font-mono font-semibold text-indigo-700">
                    {phase.phaseLabel} · {phase.subtitle}
                  </p>
                  <h3 className="mt-1 text-lg sm:text-xl font-bold text-slate-900">
                    {phase.title}
                  </h3>
                </div>

                <div className="mt-5 space-y-5">
                  {phase.steps.map((step, index) => {
                    const checked = completedSet.has(step.id);
                    const stepNum = String(index + 1).padStart(2, '0');

                    return (
                      <article
                        key={step.id}
                        className={`p-4 sm:p-5 rounded-xl border transition-colors ${
                          checked
                            ? 'bg-emerald-50/70 border-emerald-200'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            aria-label={`Mark milestone "${step.title}" as tried`}
                            onClick={() => onToggleStep(step.id)}
                            className={`mt-0.5 w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-700 ${
                              checked
                                ? 'bg-emerald-700 border-emerald-700 text-white'
                                : 'bg-white border-slate-300 hover:border-indigo-700 text-transparent'
                            }`}
                          >
                            <Check className="w-4 h-4" />
                          </button>

                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-slate-500 font-mono tabular-nums">
                              Step {stepNum} · {step.timeframe}
                              {checked ? ' · Tried' : ''}
                            </p>
                            <h4 className="mt-1 text-base font-bold text-slate-900">
                              {step.title}
                            </h4>
                            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                              {step.summary}
                            </p>
                            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                              <span className="font-semibold text-slate-800">
                                Practical tip:{' '}
                              </span>
                              {step.practicalTip}
                            </p>

                            <div className="mt-4 flex flex-wrap items-center gap-2.5">
                              {step.linkedMissionId && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onStartMission(step.linkedMissionId!)
                                  }
                                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                                >
                                  <Gamepad2 className="w-3.5 h-3.5" />
                                  <span>Try Paired Game</span>
                                </button>
                              )}

                              {step.linkedCampusTab && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenCampusTab(step.linkedCampusTab!)
                                  }
                                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-indigo-900 bg-indigo-100 hover:bg-indigo-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                                >
                                  <Trophy className="w-3.5 h-3.5" />
                                  <span>
                                    {getCampusTabLabel(step.linkedCampusTab)}
                                  </span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => onAskAIWithPrompt(step.aiPrompt)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                              >
                                <Sparkles className="w-3.5 h-3.5 text-indigo-700" />
                                <span>Ask FutureGuide</span>
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  handleSaveReminder(step.id, step.title)
                                }
                                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
                              >
                                <BookmarkPlus className="w-3.5 h-3.5 text-sky-700" />
                                <span>
                                  {savedStepId === step.id
                                    ? 'Saved to Passport!'
                                    : 'Save Reminder'}
                                </span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
