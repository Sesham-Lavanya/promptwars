export type LanguageCode = 'english' | 'telugu' | 'hindi' | 'other';

export type EducationLevel =
  | 'Completed Class 10'
  | 'Currently in Class 10'
  | 'Moving to Class 11'
  | 'Class 11–12 Student'
  | 'Polytechnic / Diploma Student'
  | 'B.Tech / Engineering Student'
  | 'Exploring options after Class 10';

export type SubjectId =
  | 'mathematics'
  | 'science'
  | 'social_studies'
  | 'languages'
  | 'art_design'
  | 'business_economics'
  | 'computer_studies'
  | 'not_sure';

export type HobbyId =
  | 'reading'
  | 'puzzles'
  | 'drawing_making'
  | 'building_experimenting'
  | 'helping_teaching'
  | 'nature_environment'
  | 'computers_tech'
  | 'organizing_leading'
  | 'writing_expressing'
  | 'sports_outdoor'
  | 'still_discovering';

export type ExplorationAreaId =
  | 'science_tech'
  | 'engineering_design'
  | 'health_life'
  | 'business_finance'
  | 'humanities_social'
  | 'arts_media'
  | 'environment_agriculture'
  | 'education_helping';

export type MissionId =
  | 'bridge'
  | 'business'
  | 'evidence'
  | 'stream_day'
  | 'myth_buster';

export type CampusTab = 'seniors' | 'colleges' | 'internships' | 'hackathons';

export type AppScreen =
  | 'welcome'
  | 'onboarding_registration'
  | 'onboarding_language'
  | 'onboarding_subjects'
  | 'onboarding_hobbies'
  | 'dashboard'
  | 'exploration_results'
  | 'all_areas'
  | 'area_detail'
  | 'missions_hub'
  | 'mission_detail'
  | 'campus_hub'
  | 'roadmap'
  | 'passport'
  | 'futureguide';

export interface UserProfile {
  name: string;
  educationLevel: EducationLevel;
  email: string;
  language: LanguageCode;
  subjects: SubjectId[];
  exploreAllSubjects: boolean;
  hobbies: HobbyId[];
  otherHobbyNote: string;
  isDemoProfile: boolean;
  onboardingCompleted: boolean;
}

export interface PassportReflections {
  enjoyed: string;
  learnMore: string;
  stillQuestion: string;
  nextStep: string;
}

export interface MissionCompletionRecord {
  missionId: MissionId;
  completedAt: string;
  attempts: number;
  lastSummary: string;
}

export interface CareerPassportState {
  exploredAreaIds: ExplorationAreaId[];
  completedMissions: MissionCompletionRecord[];
  skillsPractised: string[];
  questionsToInvestigate: string[];
  reflections: PassportReflections;
  lastViewedAreaId: ExplorationAreaId | null;
  completedRoadmapSteps?: string[];
  activeRoadmapId?: RoadmapTrackId;
}

export interface ChatMessage {
  id: string;
  sender: 'student' | 'guide';
  text: string;
  followUpSuggestions?: string[];
  timestamp: string;
  isLiveAI?: boolean;
  isError?: boolean;
}

export interface CollegeReview {
  id: string;
  collegeName: string;
  cityState: string;
  streamProgram: string;
  studentRole: string;
  teachingAndCampus: string;
  opportunitiesProvided: string;
  honestAdvice: string;
  createdAt: string;
  isCommunitySubmitted: boolean;
}

export interface SeniorStory {
  id: string;
  name: string;
  currentPath: string;
  streamTag: 'Science & Tech' | 'Health' | 'Commerce' | 'Arts & Media' | 'Diploma / Hands-On';
  yearAndPlace: string;
  afterClass10Choice: string;
  typicalWeek: string;
  biggestSurprise: string;
  adviceForJuniors: string;
  accentColor: 'sky' | 'emerald' | 'amber' | 'violet' | 'rose';
}

export interface ReliableInternship {
  id: string;
  title: string;
  provider: string;
  category: 'stipend_paid' | 'free_verified' | 'govt_portal';
  costToStudent: 'Free to apply (Never pay a fee)';
  rewardNote: string;
  whoCanApply: string;
  duration: string;
  skillsYouLearn: string;
  whyReliable: string;
  officialPortalLabel: string;
  officialPortalUrl: string;
}

export interface HackathonEvent {
  id: string;
  title: string;
  organizer: string;
  venueName: string;
  cityState: string;
  addressHint: string;
  mode: 'In-Person' | 'Hybrid' | 'Online + Regional Finals';
  scheduleWindow: string;
  eventDate?: string;
  whoCanJoin: string;
  entryFee: string;
  themesAndTracks: string;
  rulesAndRegulations?: string[];
  officialUrl?: string;
  createdAt: string;
  isCommunitySubmitted: boolean;
}

export interface AppState {
  profile: UserProfile;
  passport: CareerPassportState;
  chatHistory: ChatMessage[];
}

export interface SubjectOption {
  id: SubjectId;
  label: string;
  description: string;
  plainExample: string;
}

export interface HobbyOption {
  id: HobbyId;
  label: string;
}

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  isFullySupported: boolean;
  supportNote: string;
}

export interface StudyPathExample {
  title: string;
  explanation: string;
  termHint?: string;
}

export interface ExampleCareer {
  title: string;
  whatTheyDo: string;
}

export interface ExplorationArea {
  id: ExplorationAreaId;
  title: string;
  shortDescription: string;
  whatPeopleDo: string;
  usefulSubjects: string[];
  relatedSubjectIds: SubjectId[];
  relatedHobbyIds: HobbyId[];
  studyPathsAfterClass10: StudyPathExample[];
  exampleCareers: ExampleCareer[];
  beginnerSkills: string[];
  beginnerActivityTitle: string;
  beginnerActivityDescription: string;
  pairedMissionId: MissionId;
  relatedAreaIds: ExplorationAreaId[];
}

export interface RecommendedArea {
  area: ExplorationArea;
  reasons: string[];
  matchCount: number;
}

export type RoadmapTrackId =
  | 'software_btech'
  | 'core_engineering'
  | 'polytechnic_diploma'
  | 'health_medicine'
  | 'commerce_business'
  | 'arts_design_media'
  | 'humanities_law'
  | 'environment_agritech';

export type RoadmapStageFocus = 'all' | 'after_10' | 'class_11_12' | 'college_btech';

export interface RoadmapStep {
  id: string;
  title: string;
  timeframe: string;
  stageTag: Exclude<RoadmapStageFocus, 'all'>;
  summary: string;
  practicalTip: string;
  linkedMissionId?: MissionId;
  linkedCampusTab?: CampusTab;
  aiPrompt: string;
}

export interface RoadmapPhase {
  id: string;
  phaseLabel: string;
  title: string;
  subtitle: string;
  steps: RoadmapStep[];
}

export interface CareerRoadmap {
  id: RoadmapTrackId;
  title: string;
  areaId: ExplorationAreaId;
  whoIsThisFor: string;
  overview: string;
  switchFlexibilityNote: string;
  phases: RoadmapPhase[];
}
