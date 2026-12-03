import {
  AlertTriangle,
  BookmarkPlus,
  Building2,
  Briefcase,
  Calendar,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  MapPin,
  MessageSquarePlus,
  ScrollText,
  Search,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CAMPUS_STORIES_IMAGE,
  DEFAULT_HACKATHON_RULES,
  INITIAL_HACKATHONS,
  INTERNSHIP_SAFETY_RULES,
  RELIABLE_INTERNSHIPS,
  SENIOR_STORIES,
} from '../data/campusHubData';
import {
  CampusTab,
  CollegeReview,
  HackathonEvent,
  SeniorStory,
} from '../types/futurequest';

interface CampusHubScreenProps {
  activeTab: CampusTab;
  onChangeTab: (tab: CampusTab) => void;
  onSaveQuestionToPassport: (question: string) => void;
  onAskAIWithPrompt: (question: string) => void;
}

const LOCAL_REVIEWS_KEY = 'futurequest_local_college_reviews_v1';
const LOCAL_HACKATHONS_KEY = 'futurequest_local_hackathons_v1';

export function CampusHubScreen({
  activeTab,
  onChangeTab,
  onSaveQuestionToPassport,
  onAskAIWithPrompt,
}: CampusHubScreenProps) {
  const [seniorFilter, setSeniorFilter] = useState<string>('All');
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // College Voices state
  const [reviews, setReviews] = useState<CollegeReview[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [reviewSearch, setReviewSearch] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [formState, setFormState] = useState({
    collegeName: '',
    cityState: '',
    streamProgram: '',
    studentRole: '',
    teachingAndCampus: '',
    opportunitiesProvided: '',
    honestAdvice: '',
  });
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Internships state
  const [internshipFilter, setInternshipFilter] = useState<
    'all' | 'stipend_paid' | 'free_verified' | 'govt_portal'
  >('all');

  // Hackathons state
  const [hackathons, setHackathons] = useState<HackathonEvent[]>(INITIAL_HACKATHONS);
  const [loadingHackathons, setLoadingHackathons] = useState(true);
  const [hackathonSearch, setHackathonSearch] = useState('');
  const [cityFilter, setCityFilter] = useState<string>('All');
  const [showHackathonForm, setShowHackathonForm] = useState(false);
  const [hackathonForm, setHackathonForm] = useState({
    title: '',
    organizer: '',
    venueName: '',
    cityState: '',
    addressHint: '',
    mode: 'In-Person' as HackathonEvent['mode'],
    scheduleWindow: '',
    eventDate: '',
    whoCanJoin: 'B.Tech, Diploma & College Students',
    entryFee: '',
    themesAndTracks: '',
    rulesAndRegulations: '',
    officialUrl: '',
  });
  const [hackathonSubmitStatus, setHackathonSubmitStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [submittingHackathon, setSubmittingHackathon] = useState(false);

  useEffect(() => {
    let active = true;
    const loadReviews = async () => {
      setLoadingReviews(true);
      let localCached: CollegeReview[] = [];
      try {
        const raw = window.localStorage.getItem(LOCAL_REVIEWS_KEY);
        if (raw) {
          localCached = JSON.parse(raw) as CollegeReview[];
        }
      } catch {
        localCached = [];
      }

      try {
        const resp = await fetch('/api/college-reviews');
        if (resp.ok) {
          const data = (await resp.json()) as { reviews?: CollegeReview[] };
          const serverList = Array.isArray(data.reviews) ? data.reviews : [];
          const mergedMap = new Map<string, CollegeReview>();
          for (const item of [...localCached, ...serverList]) {
            mergedMap.set(item.id, item);
          }
          if (active) {
            setReviews(Array.from(mergedMap.values()));
          }
        } else if (active) {
          setReviews(localCached);
        }
      } catch {
        if (active) {
          setReviews(localCached);
        }
      } finally {
        if (active) setLoadingReviews(false);
      }
    };

    const loadHackathons = async () => {
      setLoadingHackathons(true);
      let localCached: HackathonEvent[] = [];
      try {
        const raw = window.localStorage.getItem(LOCAL_HACKATHONS_KEY);
        if (raw) {
          localCached = JSON.parse(raw) as HackathonEvent[];
        }
      } catch {
        localCached = [];
      }

      try {
        const resp = await fetch('/api/hackathons');
        if (resp.ok) {
          const data = (await resp.json()) as { hackathons?: HackathonEvent[] };
          const serverList = Array.isArray(data.hackathons)
            ? data.hackathons
            : INITIAL_HACKATHONS;
          const mergedMap = new Map<string, HackathonEvent>();
          for (const item of serverList) {
            mergedMap.set(item.id, item);
          }
          for (const localItem of localCached) {
            const existing = mergedMap.get(localItem.id);
            mergedMap.set(
              localItem.id,
              existing
                ? {
                    ...existing,
                    ...localItem,
                    eventDate: localItem.eventDate || existing.eventDate,
                    rulesAndRegulations: localItem.rulesAndRegulations?.length
                      ? localItem.rulesAndRegulations
                      : existing.rulesAndRegulations,
                  }
                : localItem
            );
          }
          if (active) {
            setHackathons(Array.from(mergedMap.values()));
          }
        } else if (active) {
          setHackathons([...localCached, ...INITIAL_HACKATHONS]);
        }
      } catch {
        if (active) {
          setHackathons([...localCached, ...INITIAL_HACKATHONS]);
        }
      } finally {
        if (active) setLoadingHackathons(false);
      }
    };

    void loadReviews();
    void loadHackathons();
    return () => {
      active = false;
    };
  }, []);

  const handleSaveNote = (id: string, text: string) => {
    onSaveQuestionToPassport(text);
    setSavedNoticeId(id);
    window.setTimeout(() => setSavedNoticeId(null), 2500);
  };

  const handlePostCollegeReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);
    if (
      !formState.collegeName.trim() ||
      !formState.streamProgram.trim() ||
      !formState.opportunitiesProvided.trim()
    ) {
      setSubmitStatus({
        type: 'error',
        message:
          'Please enter the college name, stream/program, and the opportunities the college provides.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch('/api/college-reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      const data = (await resp.json()) as {
        review?: CollegeReview;
        error?: string;
      };
      if (!resp.ok || !data.review) {
        throw new Error(data.error || 'Could not save review right now.');
      }

      const nextList = [data.review, ...reviews];
      setReviews(nextList);
      try {
        const existingLocal = JSON.parse(
          window.localStorage.getItem(LOCAL_REVIEWS_KEY) || '[]'
        ) as CollegeReview[];
        window.localStorage.setItem(
          LOCAL_REVIEWS_KEY,
          JSON.stringify([data.review, ...existingLocal])
        );
      } catch {
        // Ignore storage error
      }

      setFormState({
        collegeName: '',
        cityState: '',
        streamProgram: '',
        studentRole: '',
        teachingAndCampus: '',
        opportunitiesProvided: '',
        honestAdvice: '',
      });
      setShowReviewForm(false);
      setSubmitStatus({
        type: 'success',
        message: 'Thank you! Your college experience is now posted below.',
      });
    } catch (err: unknown) {
      setSubmitStatus({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to submit review right now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handlePostHackathon = async (e: React.FormEvent) => {
    e.preventDefault();
    setHackathonSubmitStatus(null);
    if (
      !hackathonForm.title.trim() ||
      !hackathonForm.venueName.trim() ||
      !hackathonForm.cityState.trim()
    ) {
      setHackathonSubmitStatus({
        type: 'error',
        message:
          'Please enter the hackathon name, venue/college place, and city/state.',
      });
      return;
    }

    setSubmittingHackathon(true);
    try {
      const resp = await fetch('/api/hackathons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(hackathonForm),
      });
      const data = (await resp.json()) as {
        hackathon?: HackathonEvent;
        error?: string;
      };
      if (!resp.ok || !data.hackathon) {
        throw new Error(data.error || 'Could not post hackathon right now.');
      }

      setHackathons((prev) => [data.hackathon!, ...prev]);
      try {
        const existingLocal = JSON.parse(
          window.localStorage.getItem(LOCAL_HACKATHONS_KEY) || '[]'
        ) as HackathonEvent[];
        window.localStorage.setItem(
          LOCAL_HACKATHONS_KEY,
          JSON.stringify([data.hackathon, ...existingLocal])
        );
      } catch {
        // Ignore storage error
      }

      setHackathonForm({
        title: '',
        organizer: '',
        venueName: '',
        cityState: '',
        addressHint: '',
        mode: 'In-Person',
        scheduleWindow: '',
        eventDate: '',
        whoCanJoin: 'B.Tech, Diploma & College Students',
        entryFee: '',
        themesAndTracks: '',
        rulesAndRegulations: '',
        officialUrl: '',
      });
      setShowHackathonForm(false);
      setHackathonSubmitStatus({
        type: 'success',
        message: 'Thank you! The hackathon and venue location are now listed below.',
      });
    } catch (err: unknown) {
      setHackathonSubmitStatus({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to submit hackathon right now.',
      });
    } finally {
      setSubmittingHackathon(false);
    }
  };

  const seniorStreams = [
    'All',
    'Science & Tech',
    'Health',
    'Commerce',
    'Arts & Media',
    'Diploma / Hands-On',
  ];

  const visibleSeniors =
    seniorFilter === 'All'
      ? SENIOR_STORIES
      : SENIOR_STORIES.filter((s) => s.streamTag === seniorFilter);

  const visibleReviews = reviews.filter((r) => {
    const q = reviewSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      r.collegeName.toLowerCase().includes(q) ||
      r.cityState.toLowerCase().includes(q) ||
      r.streamProgram.toLowerCase().includes(q) ||
      r.opportunitiesProvided.toLowerCase().includes(q)
    );
  });

  const visibleInternships =
    internshipFilter === 'all'
      ? RELIABLE_INTERNSHIPS
      : RELIABLE_INTERNSHIPS.filter((i) => i.category === internshipFilter);

  const hackathonCities = [
    'All',
    'Hyderabad',
    'Bengaluru',
    'Pune',
    'Chennai',
    'Delhi NCR',
    'Nationwide',
  ];

  const visibleHackathons = hackathons.filter((h) => {
    const matchesCity =
      cityFilter === 'All' ||
      h.cityState.toLowerCase().includes(cityFilter.toLowerCase()) ||
      h.addressHint.toLowerCase().includes(cityFilter.toLowerCase());
    if (!matchesCity) return false;

    const q = hackathonSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      h.title.toLowerCase().includes(q) ||
      h.organizer.toLowerCase().includes(q) ||
      h.venueName.toLowerCase().includes(q) ||
      h.cityState.toLowerCase().includes(q) ||
      h.addressHint.toLowerCase().includes(q) ||
      (h.eventDate ?? '').toLowerCase().includes(q) ||
      h.themesAndTracks.toLowerCase().includes(q)
    );
  });

  const getStoryAccent = (color: SeniorStory['accentColor']) => {
    switch (color) {
      case 'emerald':
        return 'bg-emerald-600';
      case 'amber':
        return 'bg-amber-600';
      case 'rose':
        return 'bg-rose-600';
      case 'violet':
        return 'bg-violet-600';
      default:
        return 'bg-sky-700';
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Vibrant Campus Hub Banner */}
      <section className="rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-900 via-sky-900 to-slate-900 text-white grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <p className="text-xs font-semibold text-amber-300 tracking-wide">
            Real Voices &amp; Safe Opportunities
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
            Seniors, Colleges, Hackathons &amp; Internships
          </h1>
          <p className="mt-3 text-sm sm:text-base text-sky-100 leading-relaxed max-w-xl">
            Read senior experiences across streams, compare college opportunities, see where B.Tech &amp; student hackathons are conducted with exact locations, and find safe internships.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onChangeTab('seniors')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors cursor-pointer min-h-[44px] ${
                activeTab === 'seniors'
                  ? 'bg-white text-slate-900'
                  : 'bg-white/15 hover:bg-white/25 text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Senior Stories</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('colleges')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors cursor-pointer min-h-[44px] ${
                activeTab === 'colleges'
                  ? 'bg-white text-slate-900'
                  : 'bg-white/15 hover:bg-white/25 text-white'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>College Voices</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('hackathons')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors cursor-pointer min-h-[44px] ${
                activeTab === 'hackathons'
                  ? 'bg-white text-slate-900'
                  : 'bg-white/15 hover:bg-white/25 text-white'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Hackathons &amp; Locations</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('internships')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors cursor-pointer min-h-[44px] ${
                activeTab === 'internships'
                  ? 'bg-white text-slate-900'
                  : 'bg-white/15 hover:bg-white/25 text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Reliable Internships</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[220px]">
          {!heroImgFailed ? (
            <img
              src={CAMPUS_STORIES_IMAGE}
              alt="College senior students talking together on a sunny campus courtyard"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-indigo-800/60 flex items-center justify-center p-8 text-center">
              <p className="text-sm text-sky-100">
                Real perspectives from students across streams and campuses
              </p>
            </div>
          )}
        </div>
      </section>

      {/* TAB 1: SENIOR STUDENT STORIES */}
      {activeTab === 'seniors' && (
        <section className="mt-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Life Inside Different Streams — Senior Student Experiences
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Honest day-to-day snapshots from students currently pursuing Science, Health, Commerce, Arts, and Polytechnic Diplomas.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {seniorStreams.map((stream) => (
              <button
                key={stream}
                type="button"
                onClick={() => setSeniorFilter(stream)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-colors cursor-pointer min-h-[40px] ${
                  seniorFilter === stream
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {stream}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleSeniors.map((senior) => (
              <article
                key={senior.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className={`h-2 w-full ${getStoryAccent(senior.accentColor)}`} />
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-sky-700">
                          {senior.streamTag} · {senior.yearAndPlace}
                        </p>
                        <h3 className="mt-1 text-xl font-bold text-slate-900">
                          {senior.name}
                        </h3>
                        <p className="text-sm font-medium text-slate-600">
                          {senior.currentPath}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3 text-sm text-slate-700 leading-relaxed">
                      <p>
                        <span className="font-semibold text-slate-900">
                          After Class 10:{' '}
                        </span>
                        {senior.afterClass10Choice}
                      </p>
                      <p>
                        <span className="font-semibold text-slate-900">
                          Typical Week:{' '}
                        </span>
                        {senior.typicalWeek}
                      </p>
                      <p>
                        <span className="font-semibold text-slate-900">
                          Biggest Surprise:{' '}
                        </span>
                        {senior.biggestSurprise}
                      </p>
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                        <p className="text-xs font-semibold text-slate-900">
                          Advice for Class 10 juniors
                        </p>
                        <p className="mt-1 text-xs sm:text-sm text-slate-700">
                          &ldquo;{senior.adviceForJuniors}&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleSaveNote(
                        senior.id,
                        `Ask more about ${senior.currentPath} (${senior.streamTag}) inspired by ${senior.name}'s story.`
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer py-1.5"
                  >
                    <BookmarkPlus className="w-4 h-4 text-sky-700" />
                    <span>
                      {savedNoticeId === senior.id
                        ? 'Saved to Passport!'
                        : 'Save to Passport'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onAskAIWithPrompt(
                        `I read ${senior.name}'s story in ${senior.currentPath}. What does a student after Class 10 need to know about exploring ${senior.streamTag}?`
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 cursor-pointer py-1.5"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Ask FutureGuide AI</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* TAB 2: COLLEGE VOICES (ALL COLLEGES REVIEWS & OPPORTUNITIES) */}
      {activeTab === 'colleges' && (
        <section className="mt-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                College Voices &amp; Campus Opportunities
              </h2>
              <p className="mt-1 text-sm text-slate-600 max-w-2xl">
                Students from any college can share what their campus is like and what clubs, labs, mentoring, or internship opportunities their college provides.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowReviewForm((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-xl transition-colors cursor-pointer shrink-0 min-h-[44px]"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>
                {showReviewForm ? 'Close Form' : 'Share Your College'}
              </span>
            </button>
          </div>

          {submitStatus && (
            <div
              className={`mt-4 p-4 rounded-xl border text-sm flex items-center gap-2 ${
                submitStatus.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{submitStatus.message}</span>
            </div>
          )}

          {showReviewForm && (
            <form
              onSubmit={handlePostCollegeReview}
              className="mt-6 bg-white border border-orange-200 rounded-2xl p-6 space-y-4"
            >
              <h3 className="text-lg font-bold text-slate-900">
                Tell juniors how your college is &amp; what opportunities it provides
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="col-name"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    College Name *
                  </label>
                  <input
                    id="col-name"
                    type="text"
                    required
                    value={formState.collegeName}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, collegeName: e.target.value }))
                    }
                    placeholder="e.g., Anurag University or Govt Polytechnic"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label
                    htmlFor="col-city"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    City / State
                  </label>
                  <input
                    id="col-city"
                    type="text"
                    value={formState.cityState}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, cityState: e.target.value }))
                    }
                    placeholder="e.g., Hyderabad, Telangana"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label
                    htmlFor="col-stream"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Stream or Course *
                  </label>
                  <input
                    id="col-stream"
                    type="text"
                    required
                    value={formState.streamProgram}
                    onChange={(e) =>
                      setFormState((p) => ({
                        ...p,
                        streamProgram: e.target.value,
                      }))
                    }
                    placeholder="e.g., B.Tech CSE / B.Com / Diploma Civil / MPC"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label
                    htmlFor="col-role"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Your Year / Role
                  </label>
                  <input
                    id="col-role"
                    type="text"
                    value={formState.studentRole}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, studentRole: e.target.value }))
                    }
                    placeholder="e.g., 2nd Year Student or Alumni"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="col-opps"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Opportunities the college provides * (clubs, labs, internships, fests)
                </label>
                <textarea
                  id="col-opps"
                  rows={2}
                  required
                  value={formState.opportunitiesProvided}
                  onChange={(e) =>
                    setFormState((p) => ({
                      ...p,
                      opportunitiesProvided: e.target.value,
                    }))
                  }
                  placeholder="Share clubs, practical labs, workshops, sports, or internship support..."
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="col-campus"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    How is teaching &amp; campus atmosphere?
                  </label>
                  <textarea
                    id="col-campus"
                    rows={2}
                    value={formState.teachingAndCampus}
                    onChange={(e) =>
                      setFormState((p) => ({
                        ...p,
                        teachingAndCampus: e.target.value,
                      }))
                    }
                    placeholder="Describe faculty support, library, or daily vibe..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label
                    htmlFor="col-advice"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Honest tip for new students
                  </label>
                  <textarea
                    id="col-advice"
                    rows={2}
                    value={formState.honestAdvice}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, honestAdvice: e.target.value }))
                    }
                    placeholder="What should juniors check or do early?"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 disabled:bg-slate-300 rounded-xl cursor-pointer min-h-[44px]"
                >
                  {submitting ? 'Posting...' : 'Post College Review'}
                </button>
              </div>
            </form>
          )}

          <div className="mt-5 relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={reviewSearch}
              onChange={(e) => setReviewSearch(e.target.value)}
              placeholder="Search by college, city, stream, or club..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:border-sky-700 focus:outline-2 focus:outline-sky-700"
            />
          </div>

          {loadingReviews ? (
            <p className="mt-6 text-sm text-slate-500">
              Loading college reviews...
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleReviews.map((rev) => (
                <article
                  key={rev.id}
                  className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-orange-700">
                          {rev.cityState} · {rev.studentRole}
                          {rev.isCommunitySubmitted ? ' · Added by Visitor' : ' · Sample Student Voice'}
                        </p>
                        <h3 className="mt-1 text-lg font-bold text-slate-900">
                          {rev.collegeName}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-slate-600">
                          {rev.streamProgram}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3 text-sm text-slate-700 leading-relaxed">
                      <div>
                        <p className="text-xs font-bold text-slate-900">
                          Opportunities provided
                        </p>
                        <p className="mt-0.5">{rev.opportunitiesProvided}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">
                          Campus &amp; teaching
                        </p>
                        <p className="mt-0.5">{rev.teachingAndCampus}</p>
                      </div>
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                        <p className="text-xs font-bold text-amber-950">
                          Student tip
                        </p>
                        <p className="mt-0.5 text-xs sm:text-sm text-amber-900">
                          {rev.honestAdvice}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 3: RELIABLE INTERNSHIPS (FREE & PAID) */}
      {activeTab === 'internships' && (
        <section className="mt-8">
          <div className="pb-5 border-b border-slate-200">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Reliable Free &amp; Paid-Stipend Internships
            </h2>
            <p className="mt-1 text-sm text-slate-600 max-w-2xl">
              Safe, trusted platforms and learning programs for school and college students—clearly marked whether they pay a stipend or offer free verified experience.
            </p>
          </div>

          {/* Safety Rules Card */}
          <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2 text-emerald-900 font-bold text-base">
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <span>How to Spot Reliable vs. Scam Internships</span>
            </div>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-emerald-950 leading-relaxed">
              {INTERNSHIP_SAFETY_RULES.map((rule) => (
                <p key={rule} className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Reliable' },
              { id: 'stipend_paid', label: 'Paid Stipend (You Earn)' },
              { id: 'free_verified', label: 'Free & Verified Learning' },
              { id: 'govt_portal', label: 'Govt Official Portals' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  setInternshipFilter(
                    tab.id as 'all' | 'stipend_paid' | 'free_verified' | 'govt_portal'
                  )
                }
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-colors cursor-pointer min-h-[40px] ${
                  internshipFilter === tab.id
                    ? 'bg-emerald-700 border-emerald-700 text-white'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleInternships.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-emerald-700">
                    {item.costToStudent} · {item.duration}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{item.provider}</p>

                  <div className="mt-4 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                    <p>
                      <span className="font-semibold text-slate-900">
                        Compensation / Type:{' '}
                      </span>
                      {item.rewardNote}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">
                        Who can apply:{' '}
                      </span>
                      {item.whoCanApply}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">
                        What you learn:{' '}
                      </span>
                      {item.skillsYouLearn}
                    </p>
                    <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3">
                      <span className="font-semibold text-slate-800">
                        Why reliable:{' '}
                      </span>
                      {item.whyReliable}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                  <a
                    href={item.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800"
                  >
                    <span>{item.officialPortalLabel}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      handleSaveNote(
                        item.id,
                        `Check ${item.title} (${item.rewardNote}) when eligible.`
                      )
                    }
                    className="text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer"
                  >
                    {savedNoticeId === item.id
                      ? 'Saved!'
                      : 'Save to Passport'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* TAB 4: HACKATHONS & LOCATIONS (B.TECH, DIPLOMA & STUDENT TEAMS) */}
      {activeTab === 'hackathons' && (
        <section className="mt-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Hackathon Places, Dates &amp; Rules (For B.Tech &amp; Curious Builders)
              </h2>
              <p className="mt-1 text-sm text-slate-600 max-w-2xl">
                Find where college and city hackathons are conducted, their dates and registration cycles, and key rules &amp; regulations before you join—or post a hackathon from your B.Tech campus.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowHackathonForm((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-xl transition-colors cursor-pointer shrink-0 min-h-[44px]"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>
                {showHackathonForm ? 'Close Form' : 'Add Hackathon Location'}
              </span>
            </button>
          </div>

          {hackathonSubmitStatus && (
            <div
              className={`mt-4 p-4 rounded-xl border text-sm flex items-center gap-2 ${
                hackathonSubmitStatus.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{hackathonSubmitStatus.message}</span>
            </div>
          )}

          {showHackathonForm && (
            <form
              onSubmit={handlePostHackathon}
              className="mt-6 bg-white border border-indigo-200 rounded-2xl p-6 space-y-4"
            >
              <h3 className="text-lg font-bold text-slate-900">
                Share a hackathon &amp; where it is conducted
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="hack-title"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Hackathon Name *
                  </label>
                  <input
                    id="hack-title"
                    type="text"
                    required
                    value={hackathonForm.title}
                    onChange={(e) =>
                      setHackathonForm((p) => ({ ...p, title: e.target.value }))
                    }
                    placeholder="e.g., Campus AI & IoT Buildathon 2026"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label
                    htmlFor="hack-org"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Organized By (College / Club)
                  </label>
                  <input
                    id="hack-org"
                    type="text"
                    value={hackathonForm.organizer}
                    onChange={(e) =>
                      setHackathonForm((p) => ({
                        ...p,
                        organizer: e.target.value,
                      }))
                    }
                    placeholder="e.g., B.Tech CSE Club, Anurag University"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label
                    htmlFor="hack-venue"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Venue / Campus Place *
                  </label>
                  <input
                    id="hack-venue"
                    type="text"
                    required
                    value={hackathonForm.venueName}
                    onChange={(e) =>
                      setHackathonForm((p) => ({
                        ...p,
                        venueName: e.target.value,
                      }))
                    }
                    placeholder="e.g., Main Auditorium, Block C or T-Hub Phase 2"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label
                    htmlFor="hack-city"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    City &amp; State *
                  </label>
                  <input
                    id="hack-city"
                    type="text"
                    required
                    value={hackathonForm.cityState}
                    onChange={(e) =>
                      setHackathonForm((p) => ({
                        ...p,
                        cityState: e.target.value,
                      }))
                    }
                    placeholder="e.g., Hyderabad, Telangana"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="hack-address"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Exact Location / Landmark / Address
                </label>
                <input
                  id="hack-address"
                  type="text"
                  value={hackathonForm.addressHint}
                  onChange={(e) =>
                    setHackathonForm((p) => ({
                      ...p,
                      addressHint: e.target.value,
                    }))
                  }
                  placeholder="e.g., Venkatapur, Ghatkesar, Hyderabad 500088"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="hack-mode"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Conduct Mode
                  </label>
                  <select
                    id="hack-mode"
                    value={hackathonForm.mode}
                    onChange={(e) =>
                      setHackathonForm((p) => ({
                        ...p,
                        mode: e.target.value as HackathonEvent['mode'],
                      }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl bg-white"
                  >
                    <option value="In-Person">In-Person</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Online + Regional Finals">
                      Online + Regional Finals
                    </option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="hack-schedule"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Cycle / Duration
                  </label>
                  <input
                    id="hack-schedule"
                    type="text"
                    value={hackathonForm.scheduleWindow}
                    onChange={(e) =>
                      setHackathonForm((p) => ({
                        ...p,
                        scheduleWindow: e.target.value,
                      }))
                    }
                    placeholder="e.g., 24-hr Weekend Sprint"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label
                    htmlFor="hack-fee"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Entry Fee
                  </label>
                  <input
                    id="hack-fee"
                    type="text"
                    value={hackathonForm.entryFee}
                    onChange={(e) =>
                      setHackathonForm((p) => ({
                        ...p,
                        entryFee: e.target.value,
                      }))
                    }
                    placeholder="e.g., Free"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="hack-date"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Event Date &amp; Registration Deadline
                  </label>
                  <input
                    id="hack-date"
                    type="text"
                    value={hackathonForm.eventDate}
                    onChange={(e) =>
                      setHackathonForm((p) => ({
                        ...p,
                        eventDate: e.target.value,
                      }))
                    }
                    placeholder="e.g., Mar 21–22, 2026 (Register by Mar 14)"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label
                    htmlFor="hack-who"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Who Can Join
                  </label>
                  <input
                    id="hack-who"
                    type="text"
                    value={hackathonForm.whoCanJoin}
                    onChange={(e) =>
                      setHackathonForm((p) => ({
                        ...p,
                        whoCanJoin: e.target.value,
                      }))
                    }
                    placeholder="e.g., B.Tech (All Years), Diploma & Juniors"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="hack-themes"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Themes / Problem Tracks
                  </label>
                  <input
                    id="hack-themes"
                    type="text"
                    value={hackathonForm.themesAndTracks}
                    onChange={(e) =>
                      setHackathonForm((p) => ({
                        ...p,
                        themesAndTracks: e.target.value,
                      }))
                    }
                    placeholder="e.g., AI, Healthcare, Smart Campus, Hardware, FinTech"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label
                    htmlFor="hack-url"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Official Registration Link (Optional)
                  </label>
                  <input
                    id="hack-url"
                    type="url"
                    value={hackathonForm.officialUrl}
                    onChange={(e) =>
                      setHackathonForm((p) => ({
                        ...p,
                        officialUrl: e.target.value,
                      }))
                    }
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="hack-rules"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Rules &amp; Regulations (One rule per line)
                </label>
                <textarea
                  id="hack-rules"
                  rows={3}
                  value={hackathonForm.rulesAndRegulations}
                  onChange={(e) =>
                    setHackathonForm((p) => ({
                      ...p,
                      rulesAndRegulations: e.target.value,
                    }))
                  }
                  placeholder={
                    'e.g., Team size 2–4 students with valid college ID\nBuild code fresh during the 24-hr event\nSubmit GitHub repo & demo slides before 10 AM'
                  }
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowHackathonForm(false)}
                  className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingHackathon}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 disabled:bg-slate-300 rounded-xl cursor-pointer min-h-[44px]"
                >
                  {submittingHackathon ? 'Posting...' : 'Post Hackathon'}
                </button>
              </div>
            </form>
          )}

          {/* City & Location Filters + Search */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {hackathonCities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setCityFilter(city)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-colors cursor-pointer min-h-[40px] ${
                    cityFilter === city
                      ? 'bg-indigo-700 border-indigo-700 text-white'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={hackathonSearch}
                onChange={(e) => setHackathonSearch(e.target.value)}
                placeholder="Search venue, city, or theme..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:border-indigo-700 focus:outline-2 focus:outline-indigo-700"
              />
            </div>
          </div>

          {loadingHackathons ? (
            <p className="mt-6 text-sm text-slate-500">
              Loading hackathon locations...
            </p>
          ) : visibleHackathons.length === 0 ? (
            <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 text-sm text-slate-600">
              No hackathon places matched that search yet. Try clearing filters or add a local hackathon using the button above.
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleHackathons.map((hack) => {
                const mapsQuery = encodeURIComponent(
                  `${hack.venueName}, ${hack.addressHint || hack.cityState}`
                );
                const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

                return (
                  <article
                    key={hack.id}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-2 bg-indigo-600" />
                      <div className="p-6">
                        <p className="text-xs font-semibold text-indigo-700">
                          {hack.mode} · {hack.entryFee}
                          {hack.isCommunitySubmitted
                            ? ' · Added by Student'
                            : ''}
                        </p>
                        <h3 className="mt-1.5 text-lg font-bold text-slate-900">
                          {hack.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Hosted by {hack.organizer}
                        </p>

                        {/* Highlighted Venue & Location Box */}
                        <div className="mt-4 bg-indigo-50 border border-indigo-200 rounded-xl p-3.5 space-y-1.5">
                          <div className="flex items-start gap-2 text-indigo-950 font-semibold text-sm">
                            <MapPin className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
                            <span>
                              {hack.venueName} — {hack.cityState}
                            </span>
                          </div>
                          <p className="text-xs text-indigo-900 pl-6 leading-relaxed">
                            Location: {hack.addressHint}
                          </p>
                          <div className="pl-6 pt-1">
                            <a
                              href={mapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-indigo-900"
                            >
                              <span>Open Location on Google Maps</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>

                        {/* Dates & Schedule Highlight */}
                        <div className="mt-3 bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start gap-2.5">
                          <Calendar className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                          <div className="text-xs leading-relaxed text-amber-950">
                            <p className="font-bold text-amber-900">
                              Dates &amp; Schedule
                            </p>
                            <p className="mt-0.5 font-medium">
                              {hack.eventDate || hack.scheduleWindow}
                            </p>
                            {hack.eventDate &&
                              hack.scheduleWindow &&
                              hack.eventDate !== hack.scheduleWindow && (
                                <p className="mt-0.5 text-amber-900">
                                  Cycle: {hack.scheduleWindow}
                                </p>
                              )}
                          </div>
                        </div>

                        <div className="mt-4 space-y-2 text-sm text-slate-700 leading-relaxed">
                          <p>
                            <span className="font-semibold text-slate-900">
                              Who can join:{' '}
                            </span>
                            {hack.whoCanJoin}
                          </p>
                          <p>
                            <span className="font-semibold text-slate-900">
                              Themes:{' '}
                            </span>
                            {hack.themesAndTracks}
                          </p>
                        </div>

                        {/* Rules & Regulations */}
                        <div className="mt-4 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                            <ScrollText className="w-4 h-4 text-indigo-700 shrink-0" />
                            <span>Rules &amp; Regulations</span>
                          </div>
                          <ul className="mt-2 space-y-1.5 text-xs text-slate-700 leading-relaxed list-disc pl-4">
                            {(hack.rulesAndRegulations &&
                            hack.rulesAndRegulations.length > 0
                              ? hack.rulesAndRegulations
                              : DEFAULT_HACKATHON_RULES
                            ).map((rule, idx) => (
                              <li key={`${hack.id}-rule-${idx}`}>{rule}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() =>
                            handleSaveNote(
                              hack.id,
                              `Check hackathon: ${hack.title} at ${hack.venueName} (${hack.cityState}).`
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer py-1"
                        >
                          <BookmarkPlus className="w-4 h-4 text-indigo-700" />
                          <span>
                            {savedNoticeId === hack.id
                              ? 'Saved!'
                              : 'Save to Passport'}
                          </span>
                        </button>

                        {hack.officialUrl && (
                          <a
                            href={hack.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-900"
                          >
                            <span>Official Site</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onAskAIWithPrompt(
                            `I want to join "${hack.title}" conducted at ${hack.venueName} (${hack.cityState}). As a beginner/B.Tech student, how should I prepare my team?`
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 cursor-pointer py-1"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Ask FutureGuide AI</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
