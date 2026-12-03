import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { Type } from '@google/genai';
import { WebSocket, WebSocketServer } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const app = express();
app.use(express.json({ limit: '10mb' }));

interface StudentContext {
  name?: string;
  educationLevel?: string;
  subjects?: string[];
  exploreAllSubjects?: boolean;
  hobbies?: string[];
  exploredAreas?: string[];
  completedMissions?: string[];
}

interface ChatTurn {
  sender: 'student' | 'guide';
  text: string;
}

interface CollegeReviewRecord {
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

const initialCollegeReviews: CollegeReviewRecord[] = [
  {
    id: 'col-1',
    collegeName: 'Government Polytechnic, Masab Tank',
    cityState: 'Hyderabad, Telangana',
    streamProgram: 'Diploma in Computer & Electronics (After Class 10)',
    studentRole: 'Final Year Diploma Student',
    teachingAndCampus:
      'Strong practical workshop hours and affordable fees. Classrooms are simple, and faculty explain basics patiently if you ask questions after lab.',
    opportunitiesProvided:
      'Hands-on hardware labs, state-level tech project expos, lateral entry prep support for B.Tech, and local MSME industrial visits.',
    honestAdvice:
      'You have to stay proactive about building mini-projects yourself; joining the workshop clubs early helps a lot.',
    createdAt: '2026-09-12T10:00:00.000Z',
    isCommunitySubmitted: false,
  },
  {
    id: 'col-2',
    collegeName: 'St. Francis Junior & Degree College',
    cityState: 'Secunderabad, Telangana',
    streamProgram: 'Commerce & Management (MEC / B.Com)',
    studentRole: '2nd Year B.Com Student',
    teachingAndCampus:
      'Welcoming campus with active student clubs, debates, and clear accounting fundamentals taught from scratch even for beginners.',
    opportunitiesProvided:
      'Entrepreneurship cell fairs, commerce fest organizing committees, guest talks from local founders, and verified NGO volunteering drives.',
    honestAdvice:
      'Attendance is taken seriously, so balance club work and classes. Great place if you like organizing events and teamwork.',
    createdAt: '2026-10-03T10:00:00.000Z',
    isCommunitySubmitted: false,
  },
  {
    id: 'col-3',
    collegeName: 'Anurag University',
    cityState: 'Hyderabad, Telangana',
    streamProgram: 'B.Tech & Engineering Innovation',
    studentRole: '3rd Year Student',
    teachingAndCampus:
      'Large green campus with dedicated coding labs, project spaces, and approachable mentors who encourage student hackathons.',
    opportunitiesProvided:
      'Campus innovation clubs, AICTE-linked internship guidance, peer mentoring, and technical symposiums across departments.',
    honestAdvice:
      'Do not wait until final year to visit the innovation cell—start attending weekend club sessions in first year.',
    createdAt: '2026-10-18T10:00:00.000Z',
    isCommunitySubmitted: false,
  },
  {
    id: 'col-4',
    collegeName: 'Fergusson College',
    cityState: 'Pune, Maharashtra',
    streamProgram: 'BA Humanities, Psychology & Media',
    studentRole: '2nd Year BA Student',
    teachingAndCampus:
      'Rich library culture, open discussions in class, and freedom to explore literature, economics, and social research.',
    opportunitiesProvided:
      'Campus journalism magazine, psychology field visits, theatre & film clubs, and research paper mentoring.',
    honestAdvice:
      'Reading outside textbooks makes classes 10x more interesting. Talk to seniors in the library clubs.',
    createdAt: '2026-11-01T10:00:00.000Z',
    isCommunitySubmitted: false,
  },
  {
    id: 'col-5',
    collegeName: 'Regional Institute of Allied Health Sciences',
    cityState: 'Bengaluru, Karnataka',
    streamProgram: 'B.Sc Nursing & Allied Health Sciences',
    studentRole: '2nd Year Student',
    teachingAndCampus:
      'Structured clinical schedule with anatomy labs and supportive senior demonstrators who walk you through hospital routines.',
    opportunitiesProvided:
      'Supervised teaching-hospital shadowing, community health camps, and certified basic life-support training.',
    honestAdvice:
      'Hospital shifts require patience and empathy—try volunteering at a local clinic before deciding.',
    createdAt: '2026-11-14T10:00:00.000Z',
    isCommunitySubmitted: false,
  },
];

const collegeReviewsStore: CollegeReviewRecord[] = [...initialCollegeReviews];

interface HackathonEventRecord {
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

const initialHackathons: HackathonEventRecord[] = [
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

const hackathonsStore: HackathonEventRecord[] = [...initialHackathons];

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

let cachedStatus: {
  checkedAt: number;
  liveAvailable: boolean;
  notice?: string;
} | null = null;

app.get('/api/futureguide/status', async (_req, res) => {
  const now = Date.now();
  if (cachedStatus && now - cachedStatus.checkedAt < 60_000) {
    res.json({
      liveAvailable: cachedStatus.liveAvailable,
      notice: cachedStatus.notice,
    });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    cachedStatus = {
      checkedAt: now,
      liveAvailable: false,
      notice:
        'Live Gemini AI is not configured yet (no GEMINI_API_KEY in Settings > Secrets).',
    };
    res.json({
      liveAvailable: false,
      notice: cachedStatus.notice,
    });
    return;
  }

  try {
    await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: 'Reply with OK',
    });
    cachedStatus = {
      checkedAt: now,
      liveAvailable: true,
    };
    res.json({ liveAvailable: true });
  } catch (err: unknown) {
    const raw = err instanceof Error ? err.message : 'Unavailable';
    let notice =
      'Live Gemini AI is unavailable right now. Sample Scripted Guide is active.';
    if (raw.toLowerCase().includes('free tier is not available')) {
      notice =
        'Live Gemini AI requires a billing-enabled key on this project (Settings > Secrets). Sample Scripted Guide is active so you can keep exploring without errors.';
    }
    cachedStatus = {
      checkedAt: now,
      liveAvailable: false,
      notice,
    };
    res.json({
      liveAvailable: false,
      notice,
    });
  }
});

app.get('/api/college-reviews', (_req, res) => {
  res.json({ reviews: collegeReviewsStore });
});

app.post('/api/college-reviews', (req, res) => {
  const body = req.body as Partial<CollegeReviewRecord>;
  const collegeName = (body.collegeName ?? '').trim();
  const cityState = (body.cityState ?? '').trim();
  const streamProgram = (body.streamProgram ?? '').trim();
  const studentRole = (body.studentRole ?? '').trim();
  const teachingAndCampus = (body.teachingAndCampus ?? '').trim();
  const opportunitiesProvided = (body.opportunitiesProvided ?? '').trim();
  const honestAdvice = (body.honestAdvice ?? '').trim();

  if (!collegeName || !streamProgram || !opportunitiesProvided) {
    res.status(400).json({
      error:
        'Please fill in the college name, stream/program, and opportunities provided.',
    });
    return;
  }

  const created: CollegeReviewRecord = {
    id: `col-user-${Date.now()}`,
    collegeName: collegeName.slice(0, 120),
    cityState: (cityState || 'India').slice(0, 80),
    streamProgram: streamProgram.slice(0, 120),
    studentRole: (studentRole || 'College Student').slice(0, 80),
    teachingAndCampus: (
      teachingAndCampus || 'Shared directly by a student visitor.'
    ).slice(0, 400),
    opportunitiesProvided: opportunitiesProvided.slice(0, 400),
    honestAdvice: (
      honestAdvice || 'Ask current students and visit the campus if possible.'
    ).slice(0, 300),
    createdAt: new Date().toISOString(),
    isCommunitySubmitted: true,
  };

  collegeReviewsStore.unshift(created);
  res.status(201).json({ review: created });
});

app.get('/api/hackathons', (_req, res) => {
  res.json({ hackathons: hackathonsStore });
});

app.post('/api/hackathons', (req, res) => {
  const body = req.body as Partial<
    Omit<HackathonEventRecord, 'rulesAndRegulations'> & {
      rulesAndRegulations?: string[] | string;
    }
  >;
  const title = (body.title ?? '').trim();
  const organizer = (body.organizer ?? '').trim();
  const venueName = (body.venueName ?? '').trim();
  const cityState = (body.cityState ?? '').trim();
  const addressHint = (body.addressHint ?? '').trim();
  const scheduleWindow = (body.scheduleWindow ?? '').trim();
  const eventDate = (body.eventDate ?? '').trim();
  const whoCanJoin = (body.whoCanJoin ?? '').trim();
  const entryFee = (body.entryFee ?? '').trim();
  const themesAndTracks = (body.themesAndTracks ?? '').trim();
  const officialUrl = (body.officialUrl ?? '').trim();
  const mode =
    body.mode === 'Hybrid' || body.mode === 'Online + Regional Finals'
      ? body.mode
      : 'In-Person';

  if (!title || !venueName || !cityState) {
    res.status(400).json({
      error:
        'Please fill in the hackathon name, venue/college place, and city/state.',
    });
    return;
  }

  let parsedRules: string[] = [];
  if (Array.isArray(body.rulesAndRegulations)) {
    parsedRules = body.rulesAndRegulations
      .map((item) => String(item).trim())
      .filter(Boolean)
      .slice(0, 8)
      .map((item) => item.slice(0, 220));
  } else if (typeof body.rulesAndRegulations === 'string') {
    parsedRules = body.rulesAndRegulations
      .split(/\r?\n|;/)
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 8)
      .map((item) => item.slice(0, 220));
  }

  if (parsedRules.length === 0) {
    parsedRules = [
      'Carry a valid student ID card for campus check-in.',
      'Build your prototype fresh during the hackathon hours — no pre-built commercial projects.',
      'Follow the organizer team-size limit and submit before the final demo cut-off.',
      'Under-18 participants must inform a parent or teacher before attending in-person venues.',
    ];
  }

  const safeUrl =
    officialUrl && (officialUrl.startsWith('https://') || officialUrl.startsWith('http://'))
      ? officialUrl.slice(0, 200)
      : undefined;

  const resolvedSchedule = (scheduleWindow || eventDate || 'Upcoming / Check campus notice').slice(0, 80);
  const resolvedEventDate = (
    eventDate ||
    scheduleWindow ||
    'Upcoming — confirm exact dates & registration deadline with organizer'
  ).slice(0, 140);

  const created: HackathonEventRecord = {
    id: `hack-user-${Date.now()}`,
    title: title.slice(0, 120),
    organizer: (organizer || 'Student & Campus Organizer').slice(0, 100),
    venueName: venueName.slice(0, 140),
    cityState: cityState.slice(0, 90),
    addressHint: (addressHint || `${venueName}, ${cityState}`).slice(0, 240),
    mode,
    scheduleWindow: resolvedSchedule,
    eventDate: resolvedEventDate,
    whoCanJoin: (whoCanJoin || 'B.Tech, Diploma & College Students').slice(0, 100),
    entryFee: (entryFee || 'Free / Student Pass').slice(0, 60),
    themesAndTracks: (
      themesAndTracks || 'Software, Hardware, AI, Social Impact & Open Innovation'
    ).slice(0, 220),
    rulesAndRegulations: parsedRules,
    officialUrl: safeUrl,
    createdAt: new Date().toISOString(),
    isCommunitySubmitted: true,
  };

  hackathonsStore.unshift(created);
  res.status(201).json({ hackathon: created });
});

app.post('/api/futureguide', async (req, res) => {
  const { question, history, profile } = (req.body ?? {}) as {
    question?: string;
    history?: ChatTurn[];
    profile?: StudentContext;
  };

  const trimmedQuestion = (question ?? '').trim();
  if (!trimmedQuestion) {
    res.status(400).json({ error: 'Please enter a question to ask FutureGuide AI.' });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'FutureGuide AI requires a Gemini API key in Settings > Secrets before live replies can run.',
    });
    return;
  }

  const studentName = profile?.name?.trim() || 'Explorer';
  const subjectsText = profile?.exploreAllSubjects
    ? 'Open to exploring all subjects'
    : profile?.subjects?.length
      ? profile.subjects.join(', ')
      : 'Not chosen yet';
  const hobbiesText = profile?.hobbies?.length
    ? profile.hobbies.join(', ')
    : 'Still discovering';
  const exploredText = profile?.exploredAreas?.length
    ? profile.exploredAreas.join(', ')
    : 'None yet';
  const missionsText = profile?.completedMissions?.length
    ? profile.completedMissions.join(', ')
    : 'None yet';

  const systemInstruction = [
    'You are FutureGuide AI, a warm, encouraging exploration helper for students who recently finished Class 10 and are unsure what to study next.',
    'Follow these strict principles:',
    '1. Use very simple, friendly English suitable for a 15-16 year old with zero coding knowledge. Explain any unfamiliar education words (like stream, diploma, polytechnic, vocational, stipend) in plain language.',
    '2. NEVER claim to know the student’s ideal career, NEVER treat quiz answers or games as proof of ability, and NEVER promise salaries, admission cutoffs, or job placement.',
    '3. Always remind students gently when helpful that interests can change, they can switch paths later, and big education choices should be discussed with a parent, teacher, or school counsellor.',
    '4. Suggest small, practical activities or questions to ask instead of pressuring them to pick one path today.',
    '5. Keep replies concise (around 90 to 160 words) and easy to scan.',
    `Student context -> Name: ${studentName}; Level: ${profile?.educationLevel || 'Completed Class 10'}; Subjects curious about: ${subjectsText}; Hobbies: ${hobbiesText}; Explored areas: ${exploredText}; Missions tried: ${missionsText}.`,
  ].join('\n');

  const recentHistory = Array.isArray(history)
    ? history
        .slice(-6)
        .map((turn) => `${turn.sender === 'student' ? 'Student' : 'FutureGuide'}: ${turn.text}`)
        .join('\n')
    : '';

  const promptContent = recentHistory
    ? `Recent conversation:\n${recentHistory}\n\nNew student question: ${trimmedQuestion}`
    : `Student question: ${trimmedQuestion}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: promptContent,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description:
                'Warm, plain-English answer tailored to a Class 10 student.',
            },
            followUpSuggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description:
                '2 or 3 short follow-up questions the student could tap next (under 10 words each).',
            },
          },
          required: ['reply', 'followUpSuggestions'],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    const cleanedJson = rawText
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    let parsed: { reply?: string; followUpSuggestions?: string[] } = {};
    try {
      parsed = JSON.parse(cleanedJson) as {
        reply?: string;
        followUpSuggestions?: string[];
      };
    } catch {
      parsed = { reply: cleanedJson };
    }

    res.json({
      reply:
        parsed.reply?.trim() ||
        'I am here to help you explore subjects and activities calmly. Could you ask that in another way?',
      followUpSuggestions: Array.isArray(parsed.followUpSuggestions)
        ? parsed.followUpSuggestions.slice(0, 3)
        : [
            'How do I compare Class 11 streams?',
            'What is a Polytechnic diploma?',
            'Suggest a small weekend activity',
          ],
    });
  } catch (err: unknown) {
    const rawMessage =
      err instanceof Error ? err.message : 'Unable to reach Gemini AI right now.';
    let readableMessage = rawMessage;
    try {
      const inner = JSON.parse(rawMessage) as { error?: { message?: string } };
      if (inner?.error?.message) {
        readableMessage = inner.error.message;
      }
    } catch {
      // keep rawMessage
    }
    console.warn('FutureGuide API status:', readableMessage);

    const lower = readableMessage.toLowerCase();
    if (lower.includes('free tier is not available')) {
      res.status(403).json({
        error:
          'This Google Cloud project needs billing enabled (or a billing-enabled GEMINI_API_KEY selected in Settings > Secrets) to run Gemini AI.',
      });
      return;
    }
    if (lower.includes('api_key') || lower.includes('permission_denied') || lower.includes('403')) {
      res.status(403).json({
        error: `Gemini API access was denied (${readableMessage}). Please check your GEMINI_API_KEY in Settings > Secrets.`,
      });
      return;
    }
    if (lower.includes('resource_exhausted') || lower.includes('429')) {
      res.status(429).json({
        error:
          'AI request limit reached right now. Please wait a moment and try again.',
      });
      return;
    }
    res.status(500).json({
      error: `FutureGuide AI could not answer right now: ${readableMessage}`,
    });
  }
});

app.post('/api/futureguide/speak', async (req, res) => {
  const { text } = (req.body ?? {}) as { text?: string };
  const cleanText = (text ?? '').trim().slice(0, 1200);
  if (!cleanText) {
    res.status(400).json({ error: 'No text provided to speak.' });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Gemini API key is required in Settings > Secrets for AI voice playback.',
    });
    return;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: cleanText,
              speechMetadata: {
                style:
                  'Warm, friendly, encouraging student mentor speaking clearly and calmly',
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio =
      response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      res.status(500).json({ error: 'No voice audio was returned by AI.' });
      return;
    }

    res.json({
      audioBase64: base64Audio,
      mimeType: 'audio/wav',
    });
  } catch (err: unknown) {
    const rawMessage =
      err instanceof Error ? err.message : 'Unable to generate AI voice right now.';
    let readable = rawMessage;
    try {
      const inner = JSON.parse(rawMessage) as { error?: { message?: string } };
      if (inner?.error?.message) readable = inner.error.message;
    } catch {
      // keep rawMessage
    }
    const status = readable.toLowerCase().includes('free tier') || readable.toLowerCase().includes('permission') ? 403 : 500;
    res.status(status).json({ error: `AI voice unavailable: ${readable}` });
  }
});

app.post('/api/futureguide/transcribe', async (req, res) => {
  const { audioBase64, mimeType } = (req.body ?? {}) as {
    audioBase64?: string;
    mimeType?: string;
  };

  if (!audioBase64) {
    res.status(400).json({ error: 'No audio recording was received.' });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Gemini API key is required in Settings > Secrets to transcribe your voice.',
    });
    return;
  }

  try {
    const cleanMime = (mimeType || 'audio/webm').split(';')[0];
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-transcribe',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: cleanMime,
              data: audioBase64,
            },
          },
          {
            text: 'Transcribe the student question clearly in English. Return only the spoken words.',
          },
        ],
      },
    });

    res.json({ transcript: (response.text ?? '').trim() });
  } catch (err: unknown) {
    const rawMessage =
      err instanceof Error ? err.message : 'Unable to transcribe audio right now.';
    let readable = rawMessage;
    try {
      const inner = JSON.parse(rawMessage) as { error?: { message?: string } };
      if (inner?.error?.message) readable = inner.error.message;
    } catch {
      // keep rawMessage
    }
    const status = readable.toLowerCase().includes('free tier') || readable.toLowerCase().includes('permission') ? 403 : 500;
    res.status(status).json({ error: `Voice transcription unavailable: ${readable}` });
  }
});

function buildStudentSystemInstruction(
  profile: StudentContext | undefined,
  voiceMode: boolean
): string {
  const studentName = profile?.name?.trim() || 'Explorer';
  const subjectsText = profile?.exploreAllSubjects
    ? 'Open to exploring all subjects'
    : profile?.subjects?.length
      ? profile.subjects.join(', ')
      : 'Not chosen yet';
  const hobbiesText = profile?.hobbies?.length
    ? profile.hobbies.join(', ')
    : 'Still discovering';
  const exploredText = profile?.exploredAreas?.length
    ? profile.exploredAreas.join(', ')
    : 'None yet';
  const missionsText = profile?.completedMissions?.length
    ? profile.completedMissions.join(', ')
    : 'None yet';

  const baseRules = [
    'You are FutureGuide AI, a warm, encouraging exploration helper for students who recently finished Class 10 and are unsure what to study next.',
    'Follow these strict principles:',
    '1. Use very simple, friendly English suitable for a 15-16 year old with zero coding knowledge. Explain any unfamiliar education words (like stream, diploma, polytechnic, vocational, stipend) in plain language.',
    '2. NEVER claim to know the student’s ideal career, NEVER treat quiz answers or games as proof of ability, and NEVER promise salaries, admission cutoffs, or job placement.',
    '3. Always remind students gently when helpful that interests can change, they can switch paths later, and big education choices should be discussed with a parent, teacher, or school counsellor.',
    '4. Suggest small, practical activities or questions to ask instead of pressuring them to pick one path today.',
    `Student context -> Name: ${studentName}; Level: ${profile?.educationLevel || 'Completed Class 10'}; Subjects curious about: ${subjectsText}; Hobbies: ${hobbiesText}; Explored areas: ${exploredText}; Missions tried: ${missionsText}.`,
  ];

  if (voiceMode) {
    baseRules.push(
      '5. You are in a live voice conversation, like a supportive mentor talking one-on-one. Speak naturally and warmly in 2 to 4 clear sentences at a time, avoid bullet symbols or markdown, and end with a gentle clarifying question when helpful so the student can ask follow-up doubts.'
    );
  } else {
    baseRules.push('5. Keep replies concise (around 90 to 160 words) and easy to scan.');
  }

  return baseRules.join('\n');
}

function parseReadableGeminiError(err: unknown): string {
  const rawMessage =
    err instanceof Error ? err.message : 'Unable to reach Gemini AI right now.';
  let readable = rawMessage;
  try {
    const inner = JSON.parse(rawMessage) as { error?: { message?: string } };
    if (inner?.error?.message) {
      readable = inner.error.message;
    }
  } catch {
    // keep rawMessage
  }
  if (readable.toLowerCase().includes('free tier is not available')) {
    return 'This Google Cloud project needs billing enabled (or a billing-enabled GEMINI_API_KEY in Settings > Secrets) for Live Gemini Voice.';
  }
  return readable;
}

function attachLiveVoiceWebSocket(server: http.Server) {
  const wss = new WebSocketServer({
    server,
    path: '/ws/futureguide-live',
  });

  wss.on('connection', (clientWs: WebSocket) => {
    let liveSession: Awaited<ReturnType<GoogleGenAI['live']['connect']>> | null = null;
    let isConnecting = false;
    let isClosed = false;
    let hasConnectedReady = false;

    const sendToClient = (payload: Record<string, unknown>) => {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    const connectLiveSession = async (profile?: StudentContext) => {
      if (isConnecting || liveSession || isClosed) return;
      const ai = getGeminiClient();
      if (!ai) {
        sendToClient({
          type: 'error',
          code: 'NO_KEY',
          message:
            'Live Gemini Voice requires a GEMINI_API_KEY in Settings > Secrets.',
        });
        clientWs.close();
        return;
      }

      isConnecting = true;
      try {
        const session = await ai.live.connect({
          model: 'gemini-3.8-live',
          config: {
            responseModalities: [Modality.AUDIO],
            inputAudioTranscription: {},
            outputAudioTranscription: {},
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Zephyr' },
              },
            },
            systemInstruction: buildStudentSystemInstruction(profile, true),
          },
          callbacks: {
            onmessage: (message: LiveServerMessage) => {
              const content = message.serverContent;
              if (content?.inputTranscription?.text) {
                sendToClient({
                  type: 'inputTranscript',
                  text: content.inputTranscription.text,
                });
              }
              if (content?.outputTranscription?.text) {
                sendToClient({
                  type: 'outputTranscript',
                  text: content.outputTranscription.text,
                });
              }
              for (const part of content?.modelTurn?.parts ?? []) {
                if (part.inlineData?.data) {
                  sendToClient({
                    type: 'audio',
                    data: part.inlineData.data,
                  });
                }
              }
              if (content?.interrupted) {
                sendToClient({ type: 'interrupted' });
              }
              if (content?.turnComplete) {
                sendToClient({ type: 'turnComplete' });
              }
            },
            onerror: (err: unknown) => {
              const readable = parseReadableGeminiError(err);
              console.warn('Gemini Live session error:', readable);
              sendToClient({
                type: 'error',
                message: readable,
              });
            },
            onclose: (closeEvent?: { reason?: string; code?: number }) => {
              if (!hasConnectedReady && !isClosed) {
                const reason = closeEvent?.reason?.trim();
                const readable = reason
                  ? parseReadableGeminiError(new Error(reason))
                  : 'Live Gemini Voice requires a billing-enabled GEMINI_API_KEY in Settings > Secrets.';
                sendToClient({
                  type: 'error',
                  message: readable,
                });
                return;
              }
              sendToClient({ type: 'closed' });
            },
          },
        });

        if (isClosed) {
          session.close();
          return;
        }
        liveSession = session;
        hasConnectedReady = true;
        sendToClient({ type: 'ready' });
      } catch (err: unknown) {
        const readable = parseReadableGeminiError(err);
        console.warn('Gemini Live connect failed:', readable);
        sendToClient({
          type: 'error',
          message: readable,
        });
        if (clientWs.readyState === WebSocket.OPEN) {
          clientWs.close();
        }
      } finally {
        isConnecting = false;
      }
    };

    clientWs.on('message', (rawData) => {
      let parsed: {
        type?: string;
        profile?: StudentContext;
        data?: string;
        text?: string;
      };
      try {
        parsed = JSON.parse(rawData.toString()) as {
          type?: string;
          profile?: StudentContext;
          data?: string;
          text?: string;
        };
      } catch {
        return;
      }

      if (parsed.type === 'init') {
        void connectLiveSession(parsed.profile);
        return;
      }

      if (parsed.type === 'audio' && parsed.data && liveSession) {
        liveSession.sendRealtimeInput({
          audio: { data: parsed.data, mimeType: 'audio/pcm;rate=16000' },
        });
        return;
      }

      if (parsed.type === 'text' && parsed.text && liveSession) {
        liveSession.sendRealtimeInput({
          text: parsed.text,
        });
      }
    });

    clientWs.on('close', () => {
      isClosed = true;
      try {
        liveSession?.close();
      } catch {
        // ignore close errors
      }
      liveSession = null;
    });
  });
}

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  const server = http.createServer(app);
  attachLiveVoiceWebSocket(server);

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`FutureQuest AI server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
