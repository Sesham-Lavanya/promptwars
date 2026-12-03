import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Compass,
  FolderHeart,
  Gamepad2,
  GraduationCap,
  Map as MapIcon,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  Waves,
} from 'lucide-react';
import { getAreaById } from '../data/areasData';
import {
  AppScreen,
  CampusTab,
  CareerPassportState,
  UserProfile,
} from '../types/futurequest';

interface DashboardScreenProps {
  profile: UserProfile;
  passport: CareerPassportState;
  onNavigate: (screen: AppScreen) => void;
  onOpenVoiceChat: () => void;
  onOpenCampusTab: (tab: CampusTab) => void;
  onOpenLastArea: () => void;
  onEditInterests: () => void;
  onOpenSettings: () => void;
}

export function DashboardScreen({
  profile,
  passport,
  onNavigate,
  onOpenVoiceChat,
  onOpenCampusTab,
  onOpenLastArea,
  onEditInterests,
  onOpenSettings,
}: DashboardScreenProps) {
  const displayName = profile.name.trim() || 'Explorer';
  const lastArea = passport.lastViewedAreaId
    ? getAreaById(passport.lastViewedAreaId)
    : null;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Vibrant Editorial Welcome Header */}
      <section className="rounded-3xl bg-gradient-to-br from-indigo-700 via-sky-700 to-cyan-700 text-white p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-sky-100">
              {profile.educationLevel}
              {profile.isDemoProfile ? ' · Sample Profile' : ''}
            </p>
            <h1 className="mt-1.5 text-2xl sm:text-3xl lg:text-4xl font-bold">
              Welcome back, {displayName}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-sky-50 max-w-2xl leading-relaxed">
              Play interactive stream games, hear from senior students, explore college opportunities, or chat with FutureGuide AI—all at your own pace.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onEditInterests}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-900 bg-white hover:bg-sky-50 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Edit Interests</span>
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-white/15 hover:bg-white/25 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>
          </div>
        </div>

        {/* Clean Progress Summary Strip */}
        <div className="mt-7 pt-6 border-t border-white/20 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-sky-100">Areas Explored</p>
            <p className="mt-0.5 text-2xl font-bold font-mono tabular-nums">
              {passport.exploredAreaIds.length} / 8
            </p>
          </div>
          <div>
            <p className="text-xs text-sky-100">Games &amp; Missions</p>
            <p className="mt-0.5 text-2xl font-bold font-mono tabular-nums">
              {passport.completedMissions.length} / 5
            </p>
          </div>
          <div>
            <p className="text-xs text-sky-100">Skills Practised</p>
            <p className="mt-0.5 text-2xl font-bold font-mono tabular-nums">
              {passport.skillsPractised.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-sky-100">Saved Questions</p>
            <p className="mt-0.5 text-2xl font-bold font-mono tabular-nums">
              {passport.questionsToInvestigate.length}
            </p>
          </div>
        </div>
      </section>

      {/* Primary Interactive Cards */}
      <section
        aria-label="Main exploration actions"
        className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between">
          <div>
            <div className="h-2 bg-sky-600" />
            <div className="p-6">
              <Compass className="w-6 h-6 text-sky-700" />
              <h2 className="mt-3 text-xl font-bold text-slate-900">
                Continue Exploring
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {lastArea
                  ? `Revisit "${lastArea.title}", or see your personalized starting points.`
                  : 'View starting areas suggested from your subjects and hobbies.'}
              </p>
            </div>
          </div>
          <div className="px-6 pb-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={
                lastArea
                  ? onOpenLastArea
                  : () => onNavigate('exploration_results')
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <span>
                {lastArea ? `Open ${lastArea.title}` : 'Starting Points'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between">
          <div>
            <div className="h-2 bg-orange-500" />
            <div className="p-6">
              <Gamepad2 className="w-6 h-6 text-orange-600" />
              <h2 className="mt-3 text-xl font-bold text-slate-900">
                Play 5 Games &amp; Missions
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Simulate a day in a stream, bust career myths, build a bridge, run a stall, or solve a garden mystery.
              </p>
            </div>
          </div>
          <div className="px-6 pb-6">
            <button
              type="button"
              onClick={() => onNavigate('missions_hub')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <span>Open Games Hub</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between">
          <div>
            <div className="h-2 bg-indigo-600" />
            <div className="p-6">
              <Sparkles className="w-6 h-6 text-indigo-700" />
              <h2 className="mt-3 text-xl font-bold text-slate-900">
                Ask FutureGuide AI
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Chat with our Gemini-powered guide for simple, friendly explanations of streams, courses, and weekend ideas.
              </p>
            </div>
          </div>
          <div className="px-6 pb-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onOpenVoiceChat}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <Waves className="w-4 h-4" />
              <span>Voice Chat</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('futureguide')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-indigo-800 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <span>Text Chat</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Seniors, College Voices, Internships & Hackathons Strip */}
      <section
        aria-label="Real voices and opportunities"
        className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <GraduationCap className="w-6 h-6 text-amber-800" />
            <h2 className="mt-3 text-lg font-bold text-slate-900">
              Senior Student Stories
            </h2>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
              See what seniors in B.Tech, Health, Commerce, Arts, and Polytechnic wish they knew earlier.
            </p>
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => onOpenCampusTab('seniors')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-900 hover:text-amber-950 cursor-pointer"
            >
              <span>Read Senior Stories</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <Building2 className="w-6 h-6 text-orange-800" />
            <h2 className="mt-3 text-lg font-bold text-slate-900">
              College Voices
            </h2>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
              Read how students across colleges rate their campus &amp; opportunities—or share your own!
            </p>
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => onOpenCampusTab('colleges')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-900 hover:text-orange-950 cursor-pointer"
            >
              <span>View &amp; Share Colleges</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <Trophy className="w-6 h-6 text-indigo-800" />
            <h2 className="mt-3 text-lg font-bold text-slate-900">
              Hackathons &amp; Locations
            </h2>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
              See where B.Tech &amp; student hackathons are conducted with exact campus/city locations.
            </p>
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => onOpenCampusTab('hackathons')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-900 hover:text-indigo-950 cursor-pointer"
            >
              <span>Find Hackathon Venues</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <Briefcase className="w-6 h-6 text-emerald-800" />
            <h2 className="mt-3 text-lg font-bold text-slate-900">
              Reliable Internships
            </h2>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
              Browse verified free &amp; paid-stipend internship portals and spot fake fee-charging scams.
            </p>
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => onOpenCampusTab('internships')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-900 hover:text-emerald-950 cursor-pointer"
            >
              <span>Check Safe Internships</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Secondary Actions Row */}
      <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <MapIcon className="w-6 h-6 text-indigo-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Learning Roadmap
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Follow step-by-step paths from Class 10 to B.Tech, hackathons, and internships.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('roadmap')}
            className="w-full sm:w-auto self-start px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-xl transition-colors cursor-pointer shrink-0 min-h-[44px]"
          >
            Open Roadmap
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <BookOpen className="w-6 h-6 text-slate-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Explore All 8 Areas
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                View every career &amp; subject area freely without filters.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('all_areas')}
            className="w-full sm:w-auto self-start px-4 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer shrink-0 min-h-[44px]"
          >
            Browse All
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <FolderHeart className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                My Career Passport
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Keep reflections, saved questions, and your next step.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('passport')}
            className="w-full sm:w-auto self-start px-4 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer shrink-0 min-h-[44px]"
          >
            Open Passport
          </button>
        </div>
      </section>
    </main>
  );
}
