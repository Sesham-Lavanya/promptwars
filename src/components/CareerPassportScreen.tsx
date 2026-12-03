import {
  ArrowRight,
  CheckCircle2,
  Info,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { getAreaById } from '../data/areasData';
import { MISSIONS_OVERVIEW } from '../data/missionsData';
import { HOBBY_OPTIONS, SUBJECT_OPTIONS } from '../data/onboardingData';
import { CAREER_ROADMAPS } from '../data/roadmapData';
import {
  AppScreen,
  CareerPassportState,
  ExplorationAreaId,
  MissionId,
  PassportReflections,
  UserProfile,
} from '../types/futurequest';

interface CareerPassportScreenProps {
  profile: UserProfile;
  passport: CareerPassportState;
  onUpdateReflections: (partial: Partial<PassportReflections>) => void;
  onAddQuestion: (question: string) => void;
  onRemoveQuestion: (index: number) => void;
  onSelectArea: (areaId: ExplorationAreaId) => void;
  onSelectMission: (missionId: MissionId) => void;
  onNavigate: (screen: AppScreen) => void;
  onResetProfile: () => void;
  onLoadRiyaDemo: () => void;
}

export function CareerPassportScreen({
  profile,
  passport,
  onUpdateReflections,
  onAddQuestion,
  onRemoveQuestion,
  onSelectArea,
  onSelectMission,
  onNavigate,
  onResetProfile,
  onLoadRiyaDemo,
}: CareerPassportScreenProps) {
  const [newQuestion, setNewQuestion] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const subjectLabels = profile.exploreAllSubjects
    ? ['Open to all subjects']
    : profile.subjects.map(
        (id) => SUBJECT_OPTIONS.find((s) => s.id === id)?.label ?? id
      );

  const hobbyLabels = profile.hobbies.map(
    (id) => HOBBY_OPTIONS.find((h) => h.id === id)?.label ?? id
  );

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newQuestion.trim();
    if (!trimmed) return;
    onAddQuestion(trimmed);
    setNewQuestion('');
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-sm font-medium text-sky-700">
            {profile.name.trim() || 'Explorer'} · {profile.educationLevel}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">
            My Career Passport
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            A notebook of what you have explored, tried, and wondered about. Bring these notes when talking with parents, teachers, or a school counsellor.
          </p>
        </div>
      </div>

      <div className="mt-6 bg-slate-100 border border-slate-200 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-700">
        <Info className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
        <span>
          Your Career Passport progress and notes are saved locally only in this current browser. Clearing browser data or switching devices will start fresh.
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Selected Interests, Explored Areas, Missions, Skills */}
        <div className="lg:col-span-6 space-y-6">
          <section className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">Selected Interests</h2>
              <button
                type="button"
                onClick={() => onNavigate('onboarding_subjects')}
                className="text-xs font-semibold text-sky-700 hover:text-sky-800 underline underline-offset-2 cursor-pointer"
              >
                Edit Interests
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <div>
                <p className="text-xs font-semibold text-slate-500">Subjects</p>
                <p className="mt-1 text-slate-800">
                  {subjectLabels.length > 0
                    ? subjectLabels.join(' · ')
                    : 'No subjects selected yet'}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Hobbies &amp; Activities
                </p>
                <p className="mt-1 text-slate-800">
                  {hobbyLabels.length > 0
                    ? hobbyLabels.join(' · ')
                    : 'No hobbies selected yet'}
                </p>
                {profile.otherHobbyNote.trim() && (
                  <p className="mt-1 text-xs text-slate-600">
                    Extra note: {profile.otherHobbyNote}
                  </p>
                )}
              </div>
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">Areas Explored</h2>
              <button
                type="button"
                onClick={() => onNavigate('all_areas')}
                className="text-xs font-semibold text-sky-700 hover:text-sky-800 underline underline-offset-2 cursor-pointer"
              >
                Browse All
              </button>
            </div>
            {passport.exploredAreaIds.length > 0 ? (
              <ul className="mt-4 space-y-2.5">
                {passport.exploredAreaIds.map((areaId) => {
                  const area = getAreaById(areaId);
                  return (
                    <li key={areaId}>
                      <button
                        type="button"
                        onClick={() => onSelectArea(areaId)}
                        className="w-full text-left px-4 py-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                      >
                        <span className="text-sm font-semibold text-slate-800">
                          {area.title}
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-slate-600">
                You haven&apos;t opened an area page yet. Visit Explore Areas to read about different paths.
              </p>
            )}
          </section>

          <section className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                Missions Completed
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('missions_hub')}
                className="text-xs font-semibold text-sky-700 hover:text-sky-800 underline underline-offset-2 cursor-pointer"
              >
                Try a Mission
              </button>
            </div>
            {passport.completedMissions.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {passport.completedMissions.map((rec) => {
                  const info = MISSIONS_OVERVIEW.find(
                    (m) => m.id === rec.missionId
                  );
                  return (
                    <li
                      key={rec.missionId}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                          <span>{info?.title ?? rec.missionId}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectMission(rec.missionId)}
                          className="text-xs font-semibold text-sky-700 hover:text-sky-800 cursor-pointer"
                        >
                          Replay
                        </button>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        {rec.lastSummary}
                      </p>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-slate-600">
                No missions tried yet. Try a 3-minute activity to see how different tasks feel!
              </p>
            )}

            <div className="mt-5 pt-4 border-t border-slate-200">
              <h3 className="text-sm font-bold text-slate-900">Skills Practised</h3>
              {passport.skillsPractised.length > 0 ? (
                <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                  {passport.skillsPractised.join(' · ')}
                </p>
              ) : (
                <p className="mt-1.5 text-xs text-slate-500">
                  Skills will appear here as you try missions.
                </p>
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  Roadmap Milestones Tried
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigate('roadmap')}
                  className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 underline underline-offset-2 cursor-pointer"
                >
                  Open Roadmap
                </button>
              </div>
              <p className="mt-1.5 text-xs text-slate-600 font-mono tabular-nums">
                {(passport.completedRoadmapSteps ?? []).length} milestones checked off
                {passport.activeRoadmapId
                  ? ` · Active: ${
                      CAREER_ROADMAPS.find((r) => r.id === passport.activeRoadmapId)
                        ?.title ?? ''
                    }`
                  : ''}
              </p>
            </div>
          </section>
        </div>

        {/* Right Column: Reflections, Questions, Next Step */}
        <div className="lg:col-span-6 space-y-6">
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">My Reflections</h2>
            <p className="text-xs text-slate-600">
              Edit these notes anytime—your thoughts are saved automatically in this browser.
            </p>

            <div>
              <label
                htmlFor="refl-enjoyed"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Something I enjoyed
              </label>
              <textarea
                id="refl-enjoyed"
                rows={2}
                value={passport.reflections.enjoyed}
                onChange={(e) =>
                  onUpdateReflections({ enjoyed: e.target.value })
                }
                placeholder="e.g., Testing different bridge shapes without worrying about marks..."
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl focus:border-sky-700 focus:outline-2 focus:outline-sky-700"
              />
            </div>

            <div>
              <label
                htmlFor="refl-learn"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Something I want to learn more about
              </label>
              <textarea
                id="refl-learn"
                rows={2}
                value={passport.reflections.learnMore}
                onChange={(e) =>
                  onUpdateReflections({ learnMore: e.target.value })
                }
                placeholder="e.g., What a Polytechnic diploma in design looks like..."
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl focus:border-sky-700 focus:outline-2 focus:outline-sky-700"
              />
            </div>

            <div>
              <label
                htmlFor="refl-question"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                A question I still have
              </label>
              <textarea
                id="refl-question"
                rows={2}
                value={passport.reflections.stillQuestion}
                onChange={(e) =>
                  onUpdateReflections({ stillQuestion: e.target.value })
                }
                placeholder="e.g., Can I combine Biology and Design in Class 11?"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl focus:border-sky-700 focus:outline-2 focus:outline-sky-700"
              />
            </div>

            <div className="pt-2 border-t border-slate-200">
              <label
                htmlFor="refl-next"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                My next step
              </label>
              <input
                id="refl-next"
                type="text"
                value={passport.reflections.nextStep}
                onChange={(e) =>
                  onUpdateReflections({ nextStep: e.target.value })
                }
                placeholder="e.g., Talk with my science teacher or try Mission B this weekend"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl focus:border-sky-700 focus:outline-2 focus:outline-sky-700"
              />
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Questions I Want to Investigate
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Keep a checklist of questions to ask a parent, teacher, or school counsellor.
            </p>

            <form onSubmit={handleAddQuestion} className="mt-4 flex gap-2">
              <input
                type="text"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="Add a question..."
                className="flex-1 px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl focus:border-sky-700 focus:outline-2 focus:outline-sky-700"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer shrink-0 min-h-[44px]"
              >
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </button>
            </form>

            {passport.questionsToInvestigate.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {passport.questionsToInvestigate.map((q, idx) => (
                  <li
                    key={`${q}-${idx}`}
                    className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800"
                  >
                    <span className="leading-relaxed">{q}</span>
                    <button
                      type="button"
                      aria-label="Remove question"
                      onClick={() => onRemoveQuestion(idx)}
                      className="p-1.5 text-slate-400 hover:text-rose-700 rounded-lg cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-xs text-slate-500">
                No questions saved yet. Add one above whenever something makes you curious.
              </p>
            )}
          </section>

          <section className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="text-base font-bold text-slate-900">
              Demo Profile Controls
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Switch to Riya&apos;s sample profile or reset everything to try onboarding from the start.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onLoadRiyaDemo}
                className="px-4 py-2.5 text-sm font-medium text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-xl transition-colors cursor-pointer min-h-[44px]"
              >
                Load Sample Profile (Riya)
              </button>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors cursor-pointer min-h-[44px]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Demo Profile</span>
                </button>
              ) : (
                <div className="w-full p-3.5 bg-rose-50 border border-rose-200 rounded-xl flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-rose-900">
                    Reset all saved interests, missions, and notes?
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
                      }}
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-rose-700 hover:bg-rose-800 rounded-lg cursor-pointer"
                    >
                      Confirm Reset
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
