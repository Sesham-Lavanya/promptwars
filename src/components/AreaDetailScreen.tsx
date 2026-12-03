import {
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  CheckCircle2,
  Gamepad2,
  Map as MapIcon,
} from 'lucide-react';
import { useState } from 'react';
import { getAreaById } from '../data/areasData';
import { MISSIONS_OVERVIEW } from '../data/missionsData';
import { ExplorationAreaId, MissionId } from '../types/futurequest';
import { PlainTerm } from './PlainTerm';

interface AreaDetailScreenProps {
  areaId: ExplorationAreaId;
  isExplored: boolean;
  onBack: () => void;
  onSelectArea: (areaId: ExplorationAreaId) => void;
  onStartMission: (missionId: MissionId) => void;
  onSaveQuestion: (question: string) => void;
  onOpenRoadmap?: (areaId: ExplorationAreaId) => void;
}

export function AreaDetailScreen({
  areaId,
  isExplored,
  onBack,
  onSelectArea,
  onStartMission,
  onSaveQuestion,
  onOpenRoadmap,
}: AreaDetailScreenProps) {
  const area = getAreaById(areaId);
  const pairedMission =
    MISSIONS_OVERVIEW.find((m) => m.id === area.pairedMissionId) ??
    MISSIONS_OVERVIEW[0];

  const [questionDraft, setQuestionDraft] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = questionDraft.trim();
    if (!trimmed) return;
    onSaveQuestion(trimmed);
    setQuestionDraft('');
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 cursor-pointer min-h-[40px]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Exploration Areas</span>
      </button>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {area.title}
          </h1>
          {isExplored && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>Added to Career Passport</span>
            </span>
          )}
        </div>

        <p className="mt-3 text-base sm:text-lg text-slate-700 leading-relaxed">
          {area.shortDescription}
        </p>

        <section className="mt-8 pt-6 border-t border-slate-200">
          <h2 className="text-lg font-bold text-slate-900">
            What people in this area do
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
            {area.whatPeopleDo}
          </p>
        </section>

        <section className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Related school subjects
            </h2>
            <p className="mt-1.5 text-xs text-slate-500">
              You do not need all of these right away—they simply connect nicely.
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {area.usefulSubjects.map((subject) => (
                <li key={subject} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-700 shrink-0" />
                  <span>{subject}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Skills beginners can practise
            </h2>
            <p className="mt-1.5 text-xs text-slate-500">
              Small habits anyone can build after Class 10.
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {area.beginnerSkills.map((skill) => (
                <li key={skill} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 shrink-0" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-8 pt-6 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Example study paths after Class 10
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                These are general examples to ask your school or counsellor about—not fixed admission rules, and no single path is best for everyone.
              </p>
            </div>
            {onOpenRoadmap && (
              <button
                type="button"
                onClick={() => onOpenRoadmap(area.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-indigo-800 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <MapIcon className="w-4 h-4" />
                <span>View Step-by-Step Roadmap</span>
              </button>
            )}
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {area.studyPathsAfterClass10.map((path) => (
              <div
                key={path.title}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4"
              >
                <h3 className="font-semibold text-sm sm:text-base text-slate-900">
                  {path.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {path.explanation}
                </p>
                {path.termHint === 'stream' && <PlainTerm termKey="stream" />}
                {path.termHint === 'diploma' && <PlainTerm termKey="diploma" />}
                {path.termHint === 'vocational' && <PlainTerm termKey="vocational" />}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 pt-6 border-t border-slate-200">
          <h2 className="text-lg font-bold text-slate-900">
            Example jobs and what people do
          </h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {area.exampleCareers.map((job) => (
              <div
                key={job.title}
                className="border border-slate-200 rounded-xl p-4 bg-white"
              >
                <h3 className="font-semibold text-sm sm:text-base text-slate-900">
                  {job.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {job.whatTheyDo}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 pt-6 border-t border-slate-200">
          <h2 className="text-lg font-bold text-slate-900">
            Try a beginner activity or mission
          </h2>
          <div className="mt-4 bg-sky-50 border border-sky-200 rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-semibold text-sky-800">
                Suggested at-home try: {area.beginnerActivityTitle}
              </p>
              <p className="mt-1.5 text-sm text-slate-700 leading-relaxed max-w-2xl">
                {area.beginnerActivityDescription}
              </p>
              <p className="mt-3 text-xs text-slate-600">
                Interactive mission paired with this area: <span className="font-semibold text-slate-800">{pairedMission.title}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onStartMission(pairedMission.id)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer shrink-0 min-h-[44px]"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Play {pairedMission.title.split(':')[0]}</span>
            </button>
          </div>
        </section>

        <section className="mt-8 pt-6 border-t border-slate-200">
          <h2 className="text-base font-bold text-slate-900">
            Have a question about {area.title}?
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            Save it to your Career Passport so you remember to ask a teacher, parent, or counsellor.
          </p>
          <form onSubmit={handleSaveQuestion} className="mt-3 flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={questionDraft}
              onChange={(e) => setQuestionDraft(e.target.value)}
              placeholder={`e.g., Does our school offer subjects helpful for ${area.title}?`}
              className="flex-1 px-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl focus:border-sky-700 focus:outline-2 focus:outline-sky-700"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer shrink-0 min-h-[44px]"
            >
              <BookmarkPlus className="w-4 h-4" />
              <span>Save Question</span>
            </button>
          </form>
          {savedNotice && (
            <p className="mt-2 text-xs font-medium text-emerald-700">
              Saved to your Career Passport!
            </p>
          )}
        </section>

        <section className="mt-8 pt-6 border-t border-slate-200">
          <h2 className="text-base font-bold text-slate-900">
            Explore related areas
          </h2>
          <div className="mt-3 flex flex-wrap gap-3">
            {area.relatedAreaIds.map((relId) => {
              const rel = getAreaById(relId);
              return (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectArea(rel.id)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer min-h-[44px]"
                >
                  <span>{rel.title}</span>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
