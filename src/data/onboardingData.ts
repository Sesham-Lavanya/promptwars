import {
  AppState,
  EducationLevel,
  HobbyOption,
  LanguageOption,
  SubjectOption,
} from '../types/futurequest';

export const WELCOME_HERO_IMAGE =
  '/src/assets/images/welcome_exploration_hero_1796221906765.jpg';

export const EDUCATION_LEVELS: EducationLevel[] = [
  'Completed Class 10',
  'Currently in Class 10',
  'Moving to Class 11',
  'Class 11–12 Student',
  'Polytechnic / Diploma Student',
  'B.Tech / Engineering Student',
  'Exploring options after Class 10',
];

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'english',
    label: 'English',
    nativeLabel: 'English',
    isFullySupported: true,
    supportNote: 'Full interface, activities, and guides are available in English.',
  },
  {
    code: 'telugu',
    label: 'Telugu',
    nativeLabel: 'తెలుగు',
    isFullySupported: false,
    supportNote:
      'English is currently supported in this prototype. Your preference for Telugu is saved so translated content can appear once added.',
  },
  {
    code: 'hindi',
    label: 'Hindi',
    nativeLabel: 'हिन्दी',
    isFullySupported: false,
    supportNote:
      'English is currently supported in this prototype. Your preference for Hindi is saved so translated content can appear once added.',
  },
  {
    code: 'other',
    label: 'Other / choose later',
    nativeLabel: 'Choose later',
    isFullySupported: false,
    supportNote:
      'English is currently active in this prototype. You can update your preferred language anytime in Settings.',
  },
];

export const SUBJECT_OPTIONS: SubjectOption[] = [
  {
    id: 'mathematics',
    label: 'Mathematics',
    description: 'Numbers, patterns, measurements, and solving step-by-step problems.',
    plainExample: 'Used in designing buildings, managing budgets, and analyzing data.',
  },
  {
    id: 'science',
    label: 'Science',
    description: 'Understanding how nature, energy, materials, and the human body work.',
    plainExample: 'Includes Physics, Chemistry, and Biology.',
  },
  {
    id: 'social_studies',
    label: 'Social Studies',
    description: 'How people, history, geography, communities, and governments work.',
    plainExample: 'Helps you understand society, laws, maps, and world events.',
  },
  {
    id: 'languages',
    label: 'Languages',
    description: 'Reading, writing, speaking clearly, and understanding stories or cultures.',
    plainExample: 'Useful for journalism, teaching, law, and sharing ideas.',
  },
  {
    id: 'art_design',
    label: 'Art and Design',
    description: 'Drawing, sketching, visual storytelling, colors, and creating useful objects.',
    plainExample: 'Used in product design, animation, architecture, and craft.',
  },
  {
    id: 'business_economics',
    label: 'Business and Economics',
    description: 'How shops, companies, money, trade, and everyday buying decisions work.',
    plainExample: 'Helpful for starting small ventures, banking, and management.',
  },
  {
    id: 'computer_studies',
    label: 'Computer Studies',
    description: 'Using digital tools, logical thinking, and learning how software or websites work.',
    plainExample: 'No prior coding experience needed—starts with everyday digital skills.',
  },
  {
    id: 'not_sure',
    label: "I'm not sure yet",
    description: 'Completely okay! Choose this if you are still figuring out what you like.',
    plainExample: 'We will show a balanced mix of starting points for you to browse.',
  },
];

export const HOBBY_OPTIONS: HobbyOption[] = [
  { id: 'reading', label: 'Reading books, novels, magazines, or articles' },
  { id: 'puzzles', label: 'Solving puzzles or playing strategy games' },
  { id: 'drawing_making', label: 'Drawing, designing, or making things' },
  { id: 'building_experimenting', label: 'Building, fixing, or experimenting' },
  { id: 'helping_teaching', label: 'Helping or teaching others' },
  { id: 'nature_environment', label: 'Learning about nature or the environment' },
  { id: 'computers_tech', label: 'Working with computers or technology' },
  { id: 'organizing_leading', label: 'Organizing events or leading a group' },
  { id: 'writing_expressing', label: 'Writing stories or expressing ideas' },
  { id: 'sports_outdoor', label: 'Sports or outdoor activities' },
  { id: 'still_discovering', label: "I'm still discovering my interests" },
];

export const PLAIN_TERMS_GLOSSARY: Record<string, { term: string; meaning: string }> = {
  stream: {
    term: 'Stream (after Class 10)',
    meaning:
      'A group of school subjects chosen together in Class 11 and 12—such as Science, Commerce, or Arts/Humanities.',
  },
  diploma: {
    term: 'Polytechnic or Diploma',
    meaning:
      'A practical, hands-on study program (often 2–3 years after Class 10) focused on skills like civil work, electronics, design, or healthcare support.',
  },
  vocational: {
    term: 'Vocational or Skill Course',
    meaning:
      'Short, job-practical training where you learn by doing—for example electrical repair, hospitality, graphic tools, or agriculture.',
  },
  prototype: {
    term: 'Prototype',
    meaning:
      'An early sample or test model built to try out an idea and learn what works before making a final version.',
  },
  revenue: {
    term: 'Income vs. Profit',
    meaning:
      'Income (revenue) is all the money customers pay you. Profit is what remains after subtracting what you spent on materials and supplies.',
  },
  evidence: {
    term: 'Observation vs. Guess',
    meaning:
      'An observation is something you can directly see, measure, or verify. A guess is an assumption that has not been checked yet.',
  },
};

export function createEmptyAppState(): AppState {
  return {
    profile: {
      name: '',
      educationLevel: 'Completed Class 10',
      email: '',
      language: 'english',
      subjects: [],
      exploreAllSubjects: false,
      hobbies: [],
      otherHobbyNote: '',
      isDemoProfile: false,
      onboardingCompleted: false,
    },
    passport: {
      exploredAreaIds: [],
      completedMissions: [],
      skillsPractised: [],
      questionsToInvestigate: [],
      reflections: {
        enjoyed: '',
        learnMore: '',
        stillQuestion: '',
        nextStep: '',
      },
      lastViewedAreaId: null,
      completedRoadmapSteps: [],
    },
    chatHistory: [
      {
        id: 'welcome-msg',
        sender: 'guide',
        text: "Hi! I'm FutureGuide AI, your personal exploration helper. Ask me anything about Class 11–12 streams, Polytechnic diplomas, college life, internships, or small activities to try. Nothing here decides your future—let's explore calmly together!",
        followUpSuggestions: [
          'What happens if I am unsure after Class 10?',
          'How do I pick between Science, Commerce, and Arts?',
          'What is a Polytechnic diploma after Class 10?',
        ],
        timestamp: new Date().toISOString(),
        isLiveAI: true,
      },
    ],
  };
}

export function createRiyaDemoState(): AppState {
  return {
    profile: {
      name: 'Riya',
      educationLevel: 'Completed Class 10',
      email: '',
      language: 'english',
      subjects: ['mathematics', 'science'],
      exploreAllSubjects: false,
      hobbies: ['reading', 'puzzles', 'building_experimenting'],
      otherHobbyNote: 'Curious about how everyday bridges and gadgets are made',
      isDemoProfile: true,
      onboardingCompleted: true,
    },
    passport: {
      exploredAreaIds: ['engineering_design'],
      completedMissions: [],
      skillsPractised: ['Comparing ideas', 'Asking curious questions'],
      questionsToInvestigate: [
        'What is the difference between studying Science in Class 11–12 and joining a Polytechnic diploma?',
        'Can someone who likes both reading and maths explore design or architecture?',
      ],
      reflections: {
        enjoyed: 'Learning how triangles make structures stronger without needing advanced maths yet.',
        learnMore: 'How environmental design and everyday technology work together.',
        stillQuestion: 'Do I have to choose only Science if I enjoy building things and reading articles?',
        nextStep: 'Talk with my science teacher and try the Build a Bridge mission.',
      },
      lastViewedAreaId: 'engineering_design',
      completedRoadmapSteps: ['ce-1'],
      activeRoadmapId: 'core_engineering',
    },
    chatHistory: [
      {
        id: 'riya-welcome',
        sender: 'guide',
        text: "Hi Riya! I see you're curious about Mathematics and Science, and enjoy reading articles, solving puzzles, and building things. Ask me anything—from Class 11 subjects to senior student life or safe internships!",
        followUpSuggestions: [
          'What paths use both Maths and hands-on building?',
          'What is a Polytechnic diploma after Class 10?',
          'How do I talk to my parents if I am still unsure?',
        ],
        timestamp: new Date().toISOString(),
        isLiveAI: true,
      },
    ],
  };
}
