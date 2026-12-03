import { ExplorationArea, ExplorationAreaId } from '../types/futurequest';

export const EXPLORATION_AREAS: ExplorationArea[] = [
  {
    id: 'science_tech',
    title: 'Science and Technology',
    shortDescription:
      'Discover how natural laws, experiments, and digital tools help people solve everyday questions.',
    whatPeopleDo:
      'People in this area ask "how does this work?" and test ideas step by step. Some work in labs studying chemistry or physics, while others build software tools, check data patterns, or maintain computer systems.',
    usefulSubjects: ['Science', 'Mathematics', 'Computer Studies'],
    relatedSubjectIds: ['science', 'mathematics', 'computer_studies'],
    relatedHobbyIds: ['puzzles', 'building_experimenting', 'computers_tech', 'reading'],
    studyPathsAfterClass10: [
      {
        title: 'Class 11–12 with Science & Maths or Computer Science',
        explanation:
          'A common school path if you want to keep options open for science, computing, or research degrees later.',
        termHint: 'stream',
      },
      {
        title: 'Polytechnic Diploma in Computer or Electronics Basics',
        explanation:
          'A hands-on 2–3 year course after Class 10 focused on practical technical skills rather than only textbooks.',
        termHint: 'diploma',
      },
      {
        title: 'Short Beginner Digital & Logic Courses',
        explanation:
          'Low-pressure workshops or school clubs where you try building simple web pages, spreadsheets, or science kits.',
      },
    ],
    exampleCareers: [
      {
        title: 'Lab Technician',
        whatTheyDo: 'Prepares samples, runs tests carefully, and records clear results for scientists or doctors.',
      },
      {
        title: 'Software Support & Web Builder',
        whatTheyDo: 'Helps people use digital tools smoothly or creates clear websites and apps.',
      },
      {
        title: 'Science Writer or Explainer',
        whatTheyDo: 'Turns tricky science ideas into easy articles, videos, or textbooks for students.',
      },
    ],
    beginnerSkills: [
      'Breaking a big problem into smaller steps',
      'Testing an idea and noting what changed',
      'Explaining technical ideas in simple words',
    ],
    beginnerActivityTitle: 'Try a 5-Minute Observation Log',
    beginnerActivityDescription:
      'Pick one everyday gadget at home (like a ceiling fan or phone charger) and write 3 questions about how it works, then look up one plain answer.',
    pairedMissionId: 'evidence',
    relatedAreaIds: ['engineering_design', 'health_life', 'environment_agriculture'],
  },
  {
    id: 'engineering_design',
    title: 'Engineering and Design',
    shortDescription:
      'Plan, sketch, build, and improve physical objects, structures, and practical tools.',
    whatPeopleDo:
      'People in engineering and design figure out how to make things safe, sturdy, comfortable, and useful. They sketch ideas, test materials, fix what breaks, and improve everyday things like bridges, bicycles, classrooms, or water filters.',
    usefulSubjects: ['Mathematics', 'Science', 'Art and Design'],
    relatedSubjectIds: ['mathematics', 'science', 'art_design', 'computer_studies'],
    relatedHobbyIds: ['building_experimenting', 'drawing_making', 'puzzles'],
    studyPathsAfterClass10: [
      {
        title: 'Class 11–12 with Physics, Chemistry, and Maths',
        explanation:
          'Keeps traditional engineering, architecture, and product design college options open later.',
        termHint: 'stream',
      },
      {
        title: 'Polytechnic Diploma (Civil, Mechanical, or Design)',
        explanation:
          'Practical training straight after Class 10 where you learn drafting, workshops, and building skills.',
        termHint: 'diploma',
      },
      {
        title: 'ITI or Technical Craft Training',
        explanation:
          'Hands-on skill training in electrical work, carpentry, machining, or CAD drawing.',
        termHint: 'vocational',
      },
    ],
    exampleCareers: [
      {
        title: 'Civil or Structural Planner',
        whatTheyDo: 'Designs safe roads, footbridges, and buildings that handle weather and weight.',
      },
      {
        title: 'Product Designer',
        whatTheyDo: 'Sketches and tests everyday items—from school backpacks to water bottles—so they are easy to use.',
      },
      {
        title: 'Renewable Energy Technician',
        whatTheyDo: 'Installs and cares for solar panels and small wind systems in homes and schools.',
      },
    ],
    beginnerSkills: [
      'Comparing materials (strength vs. weight)',
      'Sketching rough ideas before building',
      'Learning from a test that wobbles or fails',
    ],
    beginnerActivityTitle: 'Mission A: Build a Bridge',
    beginnerActivityDescription:
      'Test bridge shapes and materials in our interactive activity to see how weight travels across a span.',
    pairedMissionId: 'bridge',
    relatedAreaIds: ['science_tech', 'arts_media', 'environment_agriculture'],
  },
  {
    id: 'health_life',
    title: 'Health and Life Sciences',
    shortDescription:
      'Learn how living things grow, stay healthy, recover from illness, and support well-being.',
    whatPeopleDo:
      'People in this area care for patients, study nutrition and plants, run medical tests, or help communities stay healthy. It includes doctors and nurses, as well as lab helpers, physiotherapists, pharmacists, and public health educators.',
    usefulSubjects: ['Science', 'Languages', 'Social Studies'],
    relatedSubjectIds: ['science', 'social_studies', 'languages'],
    relatedHobbyIds: ['helping_teaching', 'nature_environment', 'reading', 'sports_outdoor'],
    studyPathsAfterClass10: [
      {
        title: 'Class 11–12 with Biology, Chemistry, and Physics',
        explanation:
          'Common path for medicine, nursing, pharmacy, nutrition, and life-science degrees.',
        termHint: 'stream',
      },
      {
        title: 'Allied Health & Paramedical Skill Courses',
        explanation:
          'Practical courses in medical lab support, first-aid assistance, or optometry support.',
        termHint: 'vocational',
      },
      {
        title: 'First-Aid & Community Health Volunteering',
        explanation:
          'School Red Cross or local health awareness activities to see if caring roles feel meaningful.',
      },
    ],
    exampleCareers: [
      {
        title: 'Nurse or Community Health Worker',
        whatTheyDo: 'Supports patients directly, checks vital signs, and guides families on daily care.',
      },
      {
        title: 'Nutrition & Diet Advisor',
        whatTheyDo: 'Helps people choose balanced everyday meals for energy, sports, or recovery.',
      },
      {
        title: 'Physiotherapy Assistant',
        whatTheyDo: 'Guides gentle movement exercises so people regain strength after an injury.',
      },
    ],
    beginnerSkills: [
      'Listening patiently and calmly',
      'Paying close attention to small details',
      'Explaining health habits clearly to others',
    ],
    beginnerActivityTitle: 'Check Your Daily Food Label',
    beginnerActivityDescription:
      'Read the ingredient and nutrition label on two packaged snacks at home and compare sugar, salt, and fiber.',
    pairedMissionId: 'evidence',
    relatedAreaIds: ['science_tech', 'education_helping', 'environment_agriculture'],
  },
  {
    id: 'business_finance',
    title: 'Business and Finance',
    shortDescription:
      'Understand how ideas become small shops or companies, how money flows, and how teams plan.',
    whatPeopleDo:
      'People in business decide what customers need, set fair prices, track income and expenses, organize teams, and keep accounts accurate. You do not need to be a maths wizard—clear thinking and fairness matter just as much.',
    usefulSubjects: ['Business and Economics', 'Mathematics', 'Social Studies'],
    relatedSubjectIds: ['business_economics', 'mathematics', 'social_studies', 'computer_studies'],
    relatedHobbyIds: ['organizing_leading', 'puzzles', 'helping_teaching', 'reading'],
    studyPathsAfterClass10: [
      {
        title: 'Class 11–12 Commerce Stream',
        explanation:
          'Typically covers Accountancy, Business Studies, and Economics—useful for finance, management, or running a venture.',
        termHint: 'stream',
      },
      {
        title: 'Accounting, Office Tools & Retail Skill Courses',
        explanation:
          'Practical courses teaching spreadsheets, billing basics, and customer communication.',
        termHint: 'vocational',
      },
      {
        title: 'School Fair or Community Stall Project',
        explanation:
          'Planning a tiny weekend stall with friends is one of the best real-life introductions.',
      },
    ],
    exampleCareers: [
      {
        title: 'Small Business Owner',
        whatTheyDo: 'Spots a local need, buys supplies wisely, serves customers, and manages daily cash flow.',
      },
      {
        title: 'Bookkeeper or Accounts Assistant',
        whatTheyDo: 'Tracks money coming in and going out so a shop or organization stays organized.',
      },
      {
        title: 'Project Coordinator',
        whatTheyDo: 'Keeps schedules, budgets, and team checklists moving smoothly.',
      },
    ],
    beginnerSkills: [
      'Comparing cost vs. selling price',
      'Planning for unexpected changes (like weather)',
      'Organizing tasks for a small team',
    ],
    beginnerActivityTitle: 'Mission B: Plan a Mini Business',
    beginnerActivityDescription:
      'Pick a simple product, set a price, and see how money comes in and goes out.',
    pairedMissionId: 'business',
    relatedAreaIds: ['humanities_social', 'arts_media', 'science_tech'],
  },
  {
    id: 'humanities_social',
    title: 'Humanities and Social Sciences',
    shortDescription:
      'Explore history, people, laws, languages, and how communities solve shared challenges.',
    whatPeopleDo:
      'People in humanities study how societies work, investigate facts, write reports, guide civic programs, or help resolve disputes fairly. Curiosity about people, stories, and fairness is at the heart of this area.',
    usefulSubjects: ['Social Studies', 'Languages', 'Business and Economics'],
    relatedSubjectIds: ['social_studies', 'languages', 'business_economics'],
    relatedHobbyIds: ['reading', 'writing_expressing', 'organizing_leading', 'helping_teaching'],
    studyPathsAfterClass10: [
      {
        title: 'Class 11–12 Humanities / Arts Stream',
        explanation:
          'Includes subjects like History, Political Science, Geography, Psychology, Sociology, or Economics.',
        termHint: 'stream',
      },
      {
        title: 'Language, Journalism, or Civic Clubs',
        explanation:
          'Debating, school newsletters, or local heritage walks build research and speaking confidence.',
      },
    ],
    exampleCareers: [
      {
        title: 'Journalist or Fact-Checker',
        whatTheyDo: 'Interviews people, checks evidence carefully, and writes clear stories about real events.',
      },
      {
        title: 'Legal Assistant or Paralegal',
        whatTheyDo: 'Organizes documents, explains everyday rights clearly, and supports lawyers.',
      },
      {
        title: 'Community Program Coordinator',
        whatTheyDo: 'Works with neighborhoods or non-profits to run local youth, library, or civic projects.',
      },
    ],
    beginnerSkills: [
      'Separating facts from rumors',
      'Listening to different viewpoints',
      'Writing a clear, fair summary',
    ],
    beginnerActivityTitle: 'Mission C: Tell a Story with Evidence',
    beginnerActivityDescription:
      'Sort useful clues from assumptions in a school garden mystery and write a clear report.',
    pairedMissionId: 'evidence',
    relatedAreaIds: ['education_helping', 'arts_media', 'business_finance'],
  },
  {
    id: 'arts_media',
    title: 'Arts, Media, and Communication',
    shortDescription:
      'Share ideas, stories, and feelings through drawing, design, photography, video, or writing.',
    whatPeopleDo:
      'People in arts and media create visuals, posters, books, short films, animations, or websites that help others understand or feel something. Good communication is useful in almost every industry.',
    usefulSubjects: ['Art and Design', 'Languages', 'Computer Studies'],
    relatedSubjectIds: ['art_design', 'languages', 'computer_studies'],
    relatedHobbyIds: ['drawing_making', 'writing_expressing', 'reading', 'computers_tech'],
    studyPathsAfterClass10: [
      {
        title: 'Class 11–12 Arts, Fine Arts, or Media Electives',
        explanation:
          'Combine creative subjects with languages or computer applications depending on school offerings.',
        termHint: 'stream',
      },
      {
        title: 'Diploma or Certificate in Visual Design / Animation',
        explanation:
          'Hands-on training in layout, typography, illustration, or video editing.',
        termHint: 'diploma',
      },
      {
        title: 'Personal Sketchbook or Story Portfolio',
        explanation:
          'Collecting your own drawings, posters, or short articles over a few months helps you see what you enjoy creating.',
      },
    ],
    exampleCareers: [
      {
        title: 'Graphic or Visual Designer',
        whatTheyDo: 'Creates clear posters, book covers, packaging, and easy-to-read app screens.',
      },
      {
        title: 'Content Writer or Storyboard Artist',
        whatTheyDo: 'Plans scenes and writes clear dialogue or articles for books, games, or learning videos.',
      },
      {
        title: 'Photographer or Video Editor',
        whatTheyDo: 'Captures moments and arranges clips and sound to tell a smooth story.',
      },
    ],
    beginnerSkills: [
      'Organizing visual information cleanly',
      'Telling a story with a beginning, middle, and end',
      'Receiving feedback and revising a draft',
    ],
    beginnerActivityTitle: 'Redesign a School Poster',
    beginnerActivityDescription:
      'Sketch a cleaner layout for an announcement poster on paper so someone passing by can read the date, place, and topic in 3 seconds.',
    pairedMissionId: 'evidence',
    relatedAreaIds: ['engineering_design', 'humanities_social', 'business_finance'],
  },
  {
    id: 'environment_agriculture',
    title: 'Environment and Agriculture',
    shortDescription:
      'Care for plants, soil, water, wildlife, and sustainable ways of growing food and energy.',
    whatPeopleDo:
      'People here study weather, soil health, forests, clean water, and modern farming. They work outdoors and in labs to protect ecosystems and help communities grow healthy food with less waste.',
    usefulSubjects: ['Science', 'Social Studies', 'Mathematics'],
    relatedSubjectIds: ['science', 'social_studies', 'mathematics'],
    relatedHobbyIds: ['nature_environment', 'sports_outdoor', 'building_experimenting'],
    studyPathsAfterClass10: [
      {
        title: 'Class 11–12 Science (Biology or Geography focus)',
        explanation:
          'Prepares you for environmental science, forestry, horticulture, or agricultural studies.',
        termHint: 'stream',
      },
      {
        title: 'Polytechnic Diploma in Agriculture or Water Management',
        explanation:
          'Practical study of soil testing, drip irrigation, seed care, and farm tools.',
        termHint: 'diploma',
      },
      {
        title: 'Home Garden or Composting Experiment',
        explanation:
          'Growing herbs in small pots and tracking sunlight and water teaches patience and observation.',
      },
    ],
    exampleCareers: [
      {
        title: 'Horticulture or Nursery Specialist',
        whatTheyDo: 'Grows healthy saplings, flowers, and kitchen-garden plants and advises growers.',
      },
      {
        title: 'Water & Soil Field Assistant',
        whatTheyDo: 'Tests local pond, well, or farm soil quality and tracks seasonal changes.',
      },
      {
        title: 'Wildlife & Eco-Education Guide',
        whatTheyDo: 'Leads nature walks and helps students understand local birds, trees, and conservation.',
      },
    ],
    beginnerSkills: [
      'Observing changes in plants, soil, and weather',
      'Keeping neat daily notes',
      'Planning sustainable use of water and materials',
    ],
    beginnerActivityTitle: 'Map 5 Local Plants',
    beginnerActivityDescription:
      'Walk around your neighborhood or schoolyard, sketch 5 different leaves, and note how much sun each plant gets.',
    pairedMissionId: 'business',
    relatedAreaIds: ['health_life', 'science_tech', 'engineering_design'],
  },
  {
    id: 'education_helping',
    title: 'Education and Helping Professions',
    shortDescription:
      'Support others as they learn new skills, gain confidence, stay active, or solve personal challenges.',
    whatPeopleDo:
      'People in education and helping professions teach classes, coach sports, run youth workshops, translate ideas, or guide students through tough decisions. Patience, kindness, and clear explanations make a big difference.',
    usefulSubjects: ['Languages', 'Social Studies', 'Science'],
    relatedSubjectIds: ['languages', 'social_studies', 'science', 'art_design'],
    relatedHobbyIds: ['helping_teaching', 'sports_outdoor', 'organizing_leading', 'writing_expressing'],
    studyPathsAfterClass10: [
      {
        title: 'Any Class 11–12 Stream Based on Subject You Love',
        explanation:
          'Teachers, coaches, and counsellors come from Science, Commerce, Arts, and Sports backgrounds!',
        termHint: 'stream',
      },
      {
        title: 'Peer Tutoring or Sports Coaching Helper',
        explanation:
          'Helping a younger sibling or classmate understand one topic shows how much you enjoy teaching.',
      },
    ],
    exampleCareers: [
      {
        title: 'School Teacher or Tutor',
        whatTheyDo: 'Breaks lessons into clear steps, encourages questions, and helps students build confidence.',
      },
      {
        title: 'Sports Coach or Fitness Trainer',
        whatTheyDo: 'Teaches safe movement, teamwork, and steady practice routines.',
      },
      {
        title: 'School Counsellor or Career Mentor',
        whatTheyDo: 'Listens without judgment and helps students explore choices calmly.',
      },
    ],
    beginnerSkills: [
      'Explaining a concept in more than one way',
      'Encouraging others when they feel stuck',
      'Organizing group games or study sessions',
    ],
    beginnerActivityTitle: 'Teach One 3-Minute Skill',
    beginnerActivityDescription:
      'Pick something simple you know—like a paper fold, a maths trick, or a warm-up stretch—and teach it kindly to a friend or family member.',
    pairedMissionId: 'bridge',
    relatedAreaIds: ['humanities_social', 'health_life', 'arts_media'],
  },
];

export function getAreaById(id: ExplorationAreaId): ExplorationArea {
  return EXPLORATION_AREAS.find((a) => a.id === id) ?? EXPLORATION_AREAS[0];
}
