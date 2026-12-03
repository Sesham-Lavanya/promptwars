import { ArrowRight, CheckCircle2, Info, SlidersHorizontal } from 'lucide-react';
import { EXPLORATION_AREAS } from '../data/areasData';
import { HOBBY_OPTIONS, SUBJECT_OPTIONS } from '../data/onboardingData';
import { getPersonalizedRecommendations } from '../services/recommendationEngine';
import { ExplorationAreaId, UserProfile } from '../types/futurequest';

interface ExplorationResultsScreenProps {
  mode: 'personalized' | 'all';
  profile: UserProfile;
  exploredAreaIds: ExplorationAreaId[];
  onSelectArea: (areaId: ExplorationAreaId) => void;
  onSwitchMode: (mode: 'personalized' | 'all') => void;
  onEditChoices: () => void;
}

const AREA_ACCENTS: Record<ExplorationAreaId, string> = {
  science_tech: 'bg-sky-600',
  engineering_design: 'bg-indigo-600',
  health_life: 'bg-emerald-600',
  business_finance: 'bg-amber-600',
  humanities_social: 'bg-rose-600',
  arts_media: 'bg-orange-600',
  environment_agriculture: 'bg-teal-600',
  education_helping: 'bg-violet-600',
};

export function ExplorationResultsScreen({
  mode,
  profile,
  exploredAreaIds,
  onSelectArea,
  onSwitchMode,
  onEditChoices,
}: ExplorationResultsScreenProps) {
  const recommendations = getPersonalizedRecommendations(profile);
  const recommendedMap = new Map(
    recommendations.map((rec) => [rec.area.id, rec.reasons])
  );

  const selectedSubjectLabels = profile.exploreAllSubjects
    ? ['Exploring all subjects']
    : profile.subjects.map(
        (id) => SUBJECT_OPTIONS.find((s) => s.id === id)?.label ?? id
      );

  const selectedHobbyLabels = profile.hobbies.map(
    (id) => HOBBY_OPTIONS.find((h) => h.id === id)?.label ?? id
  );

  const areasToShow =
    mode === 'personalized'
      ? recommendations.map((r) => ({
          area: r.area,
          reasons: r.reasons,
        }))
      : EXPLORATION_AREAS.map((area) => ({
          area,
          reasons: recommendedMap.get(area.id) ?? [],
        }));

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="rounded-3xl bg-gradient-to-r from-sky-700 via-indigo-700 to-violet-700 text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
            {mode === 'personalized'
              ? 'Your Exploration Starting Points'
              : 'Explore All Areas'}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-sky-100 max-w-2xl">
            {mode === 'personalized'
              ? 'Here are a few areas to look into based on what you shared. Click any area to see what people do and try a quick activity.'
              : 'Browse all 8 exploration areas below. You do not need any background experience to look around.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="inline-flex items-center p-1 bg-white/15 rounded-xl">
            <button
              type="button"
              onClick={() => onSwitchMode('personalized')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                mode === 'personalized'
                  ? 'bg-white text-slate-900'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Starting Points
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('all')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                mode === 'all'
                  ? 'bg-white text-slate-900'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Explore All Areas
            </button>
          </div>

          <button
            type="button"
            onClick={onEditChoices}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Edit Choices</span>
          </button>
        </div>
      </div>

      <div className="mt-6 bg-sky-50 border border-sky-200 rounded-2xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-sky-800 shrink-0 mt-0.5" />
        <div className="text-sm text-sky-950 leading-relaxed">
          <p className="font-medium">
            These are ideas to explore, not a test result or a final recommendation. Your interests can change. You can view every area.
          </p>
          {(selectedSubjectLabels.length > 0 || selectedHobbyLabels.length > 0) && (
            <p className="mt-1.5 text-xs text-sky-900">
              Current choices:{' '}
              {[...selectedSubjectLabels, ...selectedHobbyLabels.slice(0, 3)].join(' · ')}
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {areasToShow.map(({ area, reasons }) => {
          const isExplored = exploredAreaIds.includes(area.id);
          return (
            <article
              key={area.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className={`h-2 w-full ${AREA_ACCENTS[area.id]}`} />
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-xl font-bold text-slate-900">
                      {area.title}
                    </h2>
                    {isExplored && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Explored</span>
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                    {area.shortDescription}
                  </p>

                  {reasons.length > 0 && (
                    <div className="mt-4 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                      <p className="text-xs font-semibold text-slate-700">
                        Why this appeared
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {reasons.join(' ')}
                      </p>
                    </div>
                  )}

                  <div className="mt-4 space-y-2 text-sm">
                    <p className="text-slate-600">
                      <span className="font-semibold text-slate-800">
                        Useful subjects:{' '}
                      </span>
                      {area.usefulSubjects.join(' · ')}
                    </p>
                    <p className="text-slate-600">
                      <span className="font-semibold text-slate-800">
                        Example careers:{' '}
                      </span>
                      {area.exampleCareers.map((c) => c.title).join(' · ')}
                    </p>
                    <p className="text-slate-600">
                      <span className="font-semibold text-slate-800">
                        Beginner activity:{' '}
                      </span>
                      {area.beginnerActivityTitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectArea(area.id)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
                >
                  <span>Explore this area</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {mode === 'personalized' && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onSwitchMode('all')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-colors cursor-pointer min-h-[44px]"
          >
            <span>Explore All 8 Areas</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </main>
  );
}
