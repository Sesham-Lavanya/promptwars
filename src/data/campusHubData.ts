import { HackathonEvent, ReliableInternship, SeniorStory } from '../types/futurequest';

export const CAMPUS_STORIES_IMAGE =
  '/src/assets/images/campus_seniors_stories_1796222969437.jpg';

export const SENIOR_STORIES: SeniorStory[] = [
  {
    id: 'senior-karthik',
    name: 'Karthik Reddy',
    currentPath: 'B.Tech Computer Science (2nd Year)',
    streamTag: 'Science & Tech',
    yearAndPlace: 'After MPC in Class 11–12 · Hyderabad',
    afterClass10Choice:
      'I liked maths puzzles after Class 10, so I picked MPC—even though I had zero coding background at 15.',
    typicalWeek:
      'Mornings are regular classes and lab sessions. Afternoons I team up with 3 friends at our coding club to build small useful apps and practise problem solving.',
    biggestSurprise:
      'Nobody knows everything on Day 1! Half my classmates learned programming from scratch in first year. Consistency mattered way more than marks.',
    adviceForJuniors:
      'Do not panic if Physics or coding feels hard in the first 3 months. Ask seniors for help and try building one tiny project each semester.',
    accentColor: 'sky',
  },
  {
    id: 'senior-meghana',
    name: 'Meghana Nair',
    currentPath: 'B.Sc Nursing & Clinical Care (3rd Year)',
    streamTag: 'Health',
    yearAndPlace: 'After BiPC in Class 11–12 · Kochi',
    afterClass10Choice:
      'I wanted a career helping people directly, not sitting at a desk all day, so I explored Biology and Allied Health.',
    typicalWeek:
      'Three days in college anatomy & pharmacology lectures, and three mornings shadowing senior nurses in hospital wards learning patient care.',
    biggestSurprise:
      'Being calm, listening to families, and staying organized is just as important as Biology textbooks!',
    adviceForJuniors:
      'Healthcare is much bigger than just MBBS—nursing, physiotherapy, nutrition, and lab sciences are deeply rewarding paths too.',
    accentColor: 'emerald',
  },
  {
    id: 'senior-aditya',
    name: 'Aditya Sharma',
    currentPath: 'B.Com Honours & Campus Startup Club (2nd Year)',
    streamTag: 'Commerce',
    yearAndPlace: 'After Commerce (MEC) · Pune',
    afterClass10Choice:
      'Everyone told me to take Science, but I loved tracking expenses and organizing school events, so I chose Commerce.',
    typicalWeek:
      'Classes cover accountancy, business law, and economics. In the evenings I manage budgets for our college cultural fest and entrepreneurship cell.',
    biggestSurprise:
      'Commerce is very practical! Once you learn how real shops and companies handle money, every business news story makes sense.',
    adviceForJuniors:
      'If you choose Commerce because you enjoy planning and business, ignore anyone who calls it a "backup" stream—it opens huge doors.',
    accentColor: 'amber',
  },
  {
    id: 'senior-sana',
    name: 'Sana Farooq',
    currentPath: 'BA Journalism, Psychology & Media (2nd Year)',
    streamTag: 'Arts & Media',
    yearAndPlace: 'After Humanities (HEC) · Delhi',
    afterClass10Choice:
      'I loved reading stories, asking why people behave the way they do, and writing essays, so I picked Humanities.',
    typicalWeek:
      'Seminar-style classes with lots of debates, interviewing local artisans for our student newsletter, and editing short campus podcasts.',
    biggestSurprise:
      'Writing clearly and checking facts is a superpower—tech companies, NGOs, and media houses all look for strong communicators.',
    adviceForJuniors:
      'Start a small notebook or school blog after Class 10. Real curiosity and good writing beat memorizing definitions.',
    accentColor: 'rose',
  },
  {
    id: 'senior-harish',
    name: 'Harish Kumar',
    currentPath: 'Polytechnic Diploma in Mechanical Engineering (Final Year)',
    streamTag: 'Diploma / Hands-On',
    yearAndPlace: 'Joined Diploma directly after Class 10 · Vijayawada',
    afterClass10Choice:
      'I preferred fixing bikes and working with tools over sitting through heavy theory classes, so I joined a 3-year Polytechnic right after Class 10.',
    typicalWeek:
      'Four hours a day in real machine workshops—welding, CAD drawing, engine assembly—and theory classes explaining why materials behave that way.',
    biggestSurprise:
      'Diploma students get practical job skills early AND can still join B.Tech 2nd year later via lateral entry if we want a degree!',
    adviceForJuniors:
      'If you learn best with your hands, Polytechnic or ITI after Class 10 is a smart, respected route—not a lesser one.',
    accentColor: 'violet',
  },
  {
    id: 'senior-divya',
    name: 'Divya Krishnan',
    currentPath: 'B.Des Product & Industrial Design (2nd Year)',
    streamTag: 'Arts & Media',
    yearAndPlace: 'After Science + Art Portfolio · Bengaluru',
    afterClass10Choice:
      'I liked both sketching and figuring out how objects work, and discovered Product Design combines creativity with practical engineering.',
    typicalWeek:
      'Studio critiques, making cardboard prototypes of everyday tools (like ergonomic school bags), and interviewing users to test comfort.',
    biggestSurprise:
      'You can enter design colleges from ANY Class 12 stream—Science, Commerce, or Arts! Portfolios and observation matter most.',
    adviceForJuniors:
      'Notice things around your house that feel annoying to use and sketch how you would improve them. That is real design thinking!',
    accentColor: 'sky',
  },
];

export const RELIABLE_INTERNSHIPS: ReliableInternship[] = [
  {
    id: 'int-aicte',
    title: 'AICTE National Internship Portal',
    provider: 'All India Council for Technical Education (Govt. of India)',
    category: 'govt_portal',
    costToStudent: 'Free to apply (Never pay a fee)',
    rewardNote: 'Mix of Paid Stipend & Free Verified Govt/Industry Internships',
    whoCanApply: 'Polytechnic Diploma & Degree students (great to know early!)',
    duration: '4 to 12 weeks',
    skillsYouLearn: 'Real engineering, IT, public policy, urban planning, and data tasks.',
    whyReliable:
      'Official Government of India portal that verifies organizations before listing openings.',
    officialPortalLabel: 'Visit AICTE Internship Portal',
    officialPortalUrl: 'https://internship.aicte-india.org/',
  },
  {
    id: 'int-nats',
    title: 'NATS (National Apprenticeship Training Scheme)',
    provider: 'Ministry of Education, Govt. of India',
    category: 'stipend_paid',
    costToStudent: 'Free to apply (Never pay a fee)',
    rewardNote: 'Monthly Government-Regulated Stipend Paid',
    whoCanApply: 'Polytechnic Diploma holders & Graduates',
    duration: '6 to 12 months',
    skillsYouLearn: 'Hands-on industrial manufacturing, electrical, civil, and IT operations.',
    whyReliable:
      'Official central government apprenticeship program with guaranteed monthly stipend rules.',
    officialPortalLabel: 'Explore NATS Portal',
    officialPortalUrl: 'https://nats.education.gov.in/',
  },
  {
    id: 'int-internshala',
    title: 'Internshala Verified Student Internships',
    provider: 'Internshala (Use "With Stipend" & Verified Employer filters)',
    category: 'stipend_paid',
    costToStudent: 'Free to apply (Never pay a fee)',
    rewardNote: 'Paid Stipends (₹3,000–₹15,000/month typical beginner range)',
    whoCanApply: 'Class 11–12 students (part-time content/design) & College students',
    duration: '1 to 3 months (Remote or In-office)',
    skillsYouLearn: 'Social media writing, graphic design, Excel/data entry, basic web work.',
    whyReliable:
      'Bans employers from charging students fees and clearly shows stipend amount upfront.',
    officialPortalLabel: 'Browse Internshala',
    officialPortalUrl: 'https://internshala.com/internships/',
  },
  {
    id: 'int-skillindia',
    title: 'Skill India Digital & PMKVY Short Practical Tracks',
    provider: 'Ministry of Skill Development & Entrepreneurship',
    category: 'free_verified',
    costToStudent: 'Free to apply (Never pay a fee)',
    rewardNote: 'Free Govt-Certified Training + Local Apprenticeship Links',
    whoCanApply: 'Students aged 15+ (After Class 10)',
    duration: '2 to 12 weeks',
    skillsYouLearn: 'Solar tech, retail management, healthcare support, basic IT & craft.',
    whyReliable:
      'Free public government platform built specifically to help youth gain practical skills safely.',
    officialPortalLabel: 'Visit Skill India Digital',
    officialPortalUrl: 'https://www.skillindiadigital.gov.in/',
  },
  {
    id: 'int-nptel',
    title: 'SWAYAM & NPTEL Student Foundation Courses',
    provider: 'IITs & Ministry of Education',
    category: 'free_verified',
    costToStudent: 'Free to apply (Never pay a fee)',
    rewardNote: '100% Free Video Learning (Optional nominal exam fee only if certificate desired)',
    whoCanApply: 'Class 10–12 & College beginners',
    duration: '4 to 8 weeks (Self-paced)',
    skillsYouLearn: 'Intro to Design, Business Basics, Communication, Environmental Studies.',
    whyReliable:
      'Taught directly by Indian university professors with zero spam or fake promises.',
    officialPortalLabel: 'Browse SWAYAM Courses',
    officialPortalUrl: 'https://swayam.gov.in/',
  },
  {
    id: 'int-local-shadow',
    title: 'School-Verified Local NGO / Clinic / Workshop Shadowing',
    provider: 'Local Community Libraries, Red Cross, Clinics, or Small Workshops',
    category: 'free_verified',
    costToStudent: 'Free to apply (Never pay a fee)',
    rewardNote: 'Free Learning + Experience Letter (Ask your teacher to verify)',
    whoCanApply: 'Class 10 & Class 11–12 students during summer break',
    duration: '1 to 3 weeks',
    skillsYouLearn: 'Observing real work—teaching kids, organizing records, helping patients or customers.',
    whyReliable:
      'Arranging a short 1-week visit through your school teacher or family network is the safest way for 15–16 year olds to explore real work.',
    officialPortalLabel: 'Check Red Cross India Youth',
    officialPortalUrl: 'https://indianredcross.org/',
  },
];

export const INTERNSHIP_SAFETY_RULES: string[] = [
  'Rule 1: A real internship NEVER asks you to pay money for a "registration fee", "laptop deposit", or "guaranteed certificate".',
  'Rule 2: Check whether a stipend is clearly written (Paid) or if it is a volunteer/learning role (Free) before starting.',
  'Rule 3: If you are under 18 (Class 10–12), always inform a parent or teacher before attending any in-person or online internship.',
  'Rule 4: Prefer official portals (.gov.in, school-recommended NGOs, or verified listings) over random WhatsApp forwards.',
];

export const DEFAULT_HACKATHON_RULES: string[] = [
  'Carry a valid student ID card (College / Polytechnic / School) for campus entry and verification.',
  'Build your prototype fresh during the hackathon hours — pre-built commercial projects are not allowed.',
  'Follow the organizer team-size limit (usually 2–4 members) and submit code/slides before the deadline.',
  'Under-18 participants must inform a parent or teacher before attending in-person venues and follow campus safety rules.',
];

export const INITIAL_HACKATHONS: HackathonEvent[] = [
  {
    id: 'hack-sih',
    title: 'Smart India Hackathon (SIH) — Hardware & Software Editions',
    organizer: 'Ministry of Education Innovation Cell & AICTE',
    venueName: 'AICTE Nodal Engineering Centers & Participating University Campuses',
    cityState: 'Nationwide (Hyderabad, Bengaluru, Pune, Chennai, Delhi NCR & more)',
    addressHint: 'College internal screening first, then regional nodal engineering institutes across India',
    mode: 'Online + Regional Finals',
    scheduleWindow: 'Annual (Aug–Dec cycle)',
    eventDate: 'Internal campus rounds: Aug–Sep · Grand Finale: Nov–Dec (Confirm exact yearly dates on sih.gov.in)',
    whoCanJoin: 'B.Tech / B.E. & Diploma students (School track via SIH Junior)',
    entryFee: 'Free (Nominated via college SPOC)',
    themesAndTracks: 'Smart Education, Clean Energy, Healthcare, AgriTech, Robotics, AI for Public Good',
    rulesAndRegulations: [
      'Team size must be 6 members (all from the same college), including at least 1 female team member.',
      'Teams can only submit ideas through their college SPOC after clearing the internal college hackathon.',
      'Software edition runs 36 hours continuously; Hardware edition runs up to 5 days at the nodal center.',
      'Original solution only — plagiarized code or copied problem submissions lead to disqualification.',
    ],
    officialUrl: 'https://www.sih.gov.in/',
    createdAt: '2026-10-01T10:00:00.000Z',
    isCommunitySubmitted: false,
  },
  {
    id: 'hack-thub-hyd',
    title: 'T-Hub & Hyderabad Campus Innovation Hackathons',
    organizer: 'T-Hub Foundation & Partner Engineering Colleges',
    venueName: 'T-Hub Phase 2 (Raidurgam) & Campus Innovation Cells',
    cityState: 'Hyderabad, Telangana',
    addressHint: 'Plot No 1/C, Sy No 83/1, Raidurgam Panmaktha, Knowledge City, Hyderabad 500081',
    mode: 'In-Person',
    scheduleWindow: 'Year-round weekend sprints',
    eventDate: 'Weekend 24–36 hr sprints (Sat–Sun · Registration usually closes 5–7 days prior)',
    whoCanJoin: 'B.Tech (1st–4th Year), Polytechnic & Degree students',
    entryFee: 'Free / Student Pass (Verify per event)',
    themesAndTracks: 'AI Tools, FinTech, Rural Mobility, Sustainability, Student SaaS Prototypes',
    rulesAndRegulations: [
      'Team size of 2–4 members; bring a valid college ID card and laptop/charger for check-in.',
      'All code, designs, and prototypes must be created during the 24–36 hour event window.',
      'Open-source APIs and public datasets are allowed, but must be declared in your final pitch.',
      'Respect T-Hub security, visitor pass rules, and the anti-harassment code of conduct.',
    ],
    officialUrl: 'https://t-hub.co/',
    createdAt: '2026-10-12T10:00:00.000Z',
    isCommunitySubmitted: false,
  },
  {
    id: 'hack-anurag-hyd',
    title: 'Anurag University & Ghatkesar Engineering HackFest',
    organizer: 'Anurag University Innovation & Coding Clubs',
    venueName: 'Anurag University Main Campus Auditorium & Innovation Labs',
    cityState: 'Hyderabad, Telangana',
    addressHint: 'Venkatapur, Ghatkesar, Medchal–Malkajgiri District, Hyderabad 500088',
    mode: 'In-Person',
    scheduleWindow: 'Semester Tech Fests (Oct & Feb–Mar)',
    eventDate: 'Odd Sem Fest: Oct · Even Sem Fest: Feb–Mar (24-hr weekend format — check fest notice)',
    whoCanJoin: 'B.Tech, Diploma & Inter-college student teams (2–4 members)',
    entryFee: 'Free to Low Campus Pass',
    themesAndTracks: 'Web & App Prototypes, IoT Smart Campus, Data Science, Open Problem Solving',
    rulesAndRegulations: [
      'Teams of 2–4 students; cross-branch B.Tech and Diploma teams are welcome with valid college ID.',
      'Submit a 1-page problem abstract first; shortlisted teams build live in campus labs.',
      'Participants staying overnight in campus auditoriums must sign the attendance register and stay on-site.',
      'Hardware teams must bring their own microcontrollers/sensors unless provided by the lab.',
    ],
    createdAt: '2026-10-20T10:00:00.000Z',
    isCommunitySubmitted: false,
  },
  {
    id: 'hack-bengaluru-blr',
    title: 'Bengaluru Open Build & DeepTech Student Hackathons',
    organizer: 'IIIT-B, BMSCE, RVCE & Bengaluru Developer Communities',
    venueName: 'Electronics City (IIIT-B) & Basavanagudi / Mysuru Road Campuses',
    cityState: 'Bengaluru, Karnataka',
    addressHint: '26/C, Opposite Infosys Gate, Electronics City Phase 1, Bengaluru 560100',
    mode: 'Hybrid',
    scheduleWindow: 'Monthly & Annual Campus Fests',
    eventDate: 'Monthly community sprints & Mar–Apr / Sep–Oct campus fests (Register ~2 weeks ahead)',
    whoCanJoin: 'B.Tech, BCA, Design & curious Class 11–12 / Diploma builders',
    entryFee: 'Free (Application-based)',
    themesAndTracks: 'Open Source, Accessible Tech, Climate Tech, Hardware & UI/UX Design',
    rulesAndRegulations: [
      'Teams of 1–4 members; beginners and first-time builders are encouraged to join.',
      'Push all project code to a public GitHub/GitLab repo before the submission cut-off time.',
      'No paid entry-fee scams — verified college/community tracks confirm selection by official email.',
      'Under-18 builders attending in-person days must carry parent consent and school/junior college ID.',
    ],
    createdAt: '2026-11-02T10:00:00.000Z',
    isCommunitySubmitted: false,
  },
  {
    id: 'hack-pune-coep',
    title: 'Pune Engineering & MindSpark Maker Hackathons',
    organizer: 'COEP Technological University & Pune Student Chapters',
    venueName: 'COEP Shivajinagar Campus & Science Park Venues',
    cityState: 'Pune, Maharashtra',
    addressHint: 'Wellesley Rd, Shivajinagar, Pune, Maharashtra 411005',
    mode: 'In-Person',
    scheduleWindow: 'Annual Autumn & Spring Tech Fests',
    eventDate: 'Autumn Fest: Sep–Oct · Spring Tech Tracks: Feb–Mar (Check MindSpark schedule)',
    whoCanJoin: 'B.Tech, Polytechnic Diploma & Junior College Tech Teams',
    entryFee: 'Free / Nominal Fest Entry',
    themesAndTracks: 'Robotics, Embedded Systems, Civil/Smart Cities, AI & Software Sprints',
    rulesAndRegulations: [
      'Team size of 2–4 students; carry original college/polytechnic ID card at campus reporting.',
      'Hardware bots must meet safety size/voltage limits shared in the event rulebook.',
      'Judges score on working prototype, originality, problem clarity, and live demo — not just slides.',
      'Campus safety rules strictly prohibit hazardous batteries, open flames, or damage to lab gear.',
    ],
    createdAt: '2026-11-09T10:00:00.000Z',
    isCommunitySubmitted: false,
  },
  {
    id: 'hack-chennai-iitm',
    title: 'Shaastra & Chennai Campus Hardware-Software Hackathons',
    organizer: 'IIT Madras Shaastra & Anna University Tech Clubs',
    venueName: 'IIT Madras Campus (Guindy / Adyar) & Anna University Guindy',
    cityState: 'Chennai, Tamil Nadu',
    addressHint: 'Sardar Patel Rd, Guindy / Adyar, Chennai, Tamil Nadu 600036',
    mode: 'In-Person',
    scheduleWindow: 'January & March Campus Festivals',
    eventDate: 'Shaastra: Early January (4-day fest) · Anna Univ Tech Fests: Feb–Mar (Check shaastra.org)',
    whoCanJoin: 'B.Tech, B.E., Diploma & High School Junior Tracks',
    entryFee: 'Free / Fest Registration',
    themesAndTracks: 'Autonomous Bots, BioTech, FinTech, Sustainable Engineering',
    rulesAndRegulations: [
      'Register online ahead of the fest to receive your campus gate pass (QR pass + student ID required).',
      'Team size is 2–4 members; Junior/High School tracks require teacher or parent guardian details.',
      'Only work built after the problem statement release counts toward final judging.',
      'Plagiarism or tampering with another team’s hardware/demo results in immediate disqualification.',
    ],
    officialUrl: 'https://www.shaastra.org/',
    createdAt: '2026-11-15T10:00:00.000Z',
    isCommunitySubmitted: false,
  },
  {
    id: 'hack-delhi-ncr',
    title: 'Delhi NCR University & Tryst / E-Summit Hackathons',
    organizer: 'DTU, NSUT & IIT Delhi Student Innovation Chapters',
    venueName: 'Hauz Khas (IITD), Rohini (DTU) & Dwarka (NSUT) Campuses',
    cityState: 'Delhi NCR',
    addressHint: 'Hauz Khas, New Delhi 110016 & Shahbad Daulatpur / Dwarka Sector 3',
    mode: 'In-Person',
    scheduleWindow: 'Feb–April & Oct–Nov Seasons',
    eventDate: 'Spring Fest Season: Feb–Apr · Autumn Sprints: Oct–Nov (Shortlist round 10 days prior)',
    whoCanJoin: 'B.Tech, B.Sc, Design & Beginner Student Teams',
    entryFee: 'Free (Shortlisted via idea pitch)',
    themesAndTracks: 'Civic Tech, EdTech, AI Agents, Social Impact & Product Design',
    rulesAndRegulations: [
      'Teams of 2–4 students; Round 1 is an online PPT/GitHub idea pitch before campus finals.',
      'Bring valid student photo ID for metro-accessible campus entry gates.',
      'Final pitch is typically 3–5 minutes live demo + 2 minutes Q&A with mentors and judges.',
      'All team members must follow campus conduct and submit original open/student work.',
    ],
    createdAt: '2026-11-20T10:00:00.000Z',
    isCommunitySubmitted: false,
  },
];
