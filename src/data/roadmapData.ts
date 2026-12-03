import {
  CareerRoadmap,
  ExplorationAreaId,
  RoadmapTrackId,
  UserProfile,
} from '../types/futurequest';

export const CAREER_ROADMAPS: CareerRoadmap[] = [
  {
    id: 'software_btech',
    title: 'Software, AI & B.Tech Computer Science Roadmap',
    areaId: 'science_tech',
    whoIsThisFor: 'Class 10–12 students curious about apps/AI & current B.Tech / BCA students',
    overview:
      'A step-by-step path from zero coding experience after Class 10 all the way through Class 11–12 (or Polytechnic), B.Tech CS/AI projects, hackathons, and safe internships.',
    switchFlexibilityNote:
      'You can start coding at any stage—even if you choose Commerce or Arts in Class 11–12, paths like BCA, B.Sc IT, or Polytechnic CS still stay open.',
    phases: [
      {
        id: 'sw-p1',
        phaseLabel: 'Phase 01',
        title: 'Explore Logic & Everyday Tech (After Class 10)',
        subtitle: 'No prior coding needed—build curiosity first',
        steps: [
          {
            id: 'sw-1',
            title: 'Try visual logic & everyday problem solving',
            timeframe: '2–4 weeks · Beginner',
            stageTag: 'after_10',
            summary:
              'Notice how daily apps (like maps, bus trackers, or calculators) break big tasks into small steps.',
            practicalTip:
              'Play the "Solve the Garden Mystery" or "Day in This Stream" mission to practise evidence and decision-making.',
            linkedMissionId: 'stream_day',
            aiPrompt:
              'I have zero coding knowledge after Class 10. How can I test if Software and Tech suits me in 2 weeks?',
          },
          {
            id: 'sw-2',
            title: 'Build one tiny beginner digital project',
            timeframe: 'Weekend try · Zero cost',
            stageTag: 'after_10',
            summary:
              'Use free tools like Scratch, a basic HTML page, or a spreadsheet budget to create something working.',
            practicalTip:
              'Keep it tiny—a 1-page study timetable or quiz page counts as a real first project.',
            aiPrompt:
              'Suggest 3 super simple weekend tech projects for a beginner who has never coded before.',
          },
        ],
      },
      {
        id: 'sw-p2',
        phaseLabel: 'Phase 02',
        title: 'Choose Your Study Foundation (Class 11–12 or Polytechnic)',
        subtitle: 'Keep options open while learning core fundamentals',
        steps: [
          {
            id: 'sw-3',
            title: 'Pick MPC (Maths, Physics, Chemistry) or Polytechnic CSE/IT',
            timeframe: '2–3 years · Foundation',
            stageTag: 'class_11_12',
            summary:
              'MPC in Class 11–12 keeps B.Tech / B.E. open; a 3-year Polytechnic Diploma gives early hands-on lab training right after Class 10.',
            practicalTip:
              'Discuss both options with your parents and school teachers—don’t rely only on coaching ads.',
            linkedCampusTab: 'seniors',
            aiPrompt:
              'Compare Class 11–12 MPC vs a 3-year Polytechnic Diploma in Computer Science after Class 10.',
          },
          {
            id: 'sw-4',
            title: 'Learn one starter language cleanly (Python or C/JavaScript)',
            timeframe: '2–3 months · Self-paced',
            stageTag: 'class_11_12',
            summary:
              'Focus on loops, lists, and clear problem thinking rather than memorizing syntax.',
            practicalTip:
              'Practice explaining each 10-line program out loud in plain English.',
            aiPrompt:
              'Should a Class 11–12 or 1st-year student start with Python, C, or JavaScript, and how much time per week is enough?',
          },
        ],
      },
      {
        id: 'sw-p3',
        phaseLabel: 'Phase 03',
        title: 'B.Tech / College Build, Hackathons & Real Teams',
        subtitle: 'Turn classroom theory into working prototypes',
        steps: [
          {
            id: 'sw-5',
            title: 'Build 2–3 real projects & put them on GitHub',
            timeframe: 'B.Tech Years 1–2',
            stageTag: 'college_btech',
            summary:
              'Create small tools that solve real student problems—like a campus notes finder, attendance tracker, or local shop helper.',
            practicalTip:
              'Document how your project works with screenshots and clear setup steps.',
            linkedCampusTab: 'colleges',
            aiPrompt:
              'What kind of beginner projects look great for a 1st or 2nd year B.Tech student?',
          },
          {
            id: 'sw-6',
            title: 'Join your first college or city Hackathon',
            timeframe: 'B.Tech Years 1–4 · Weekend sprint',
            stageTag: 'college_btech',
            summary:
              'Form a 2–4 member team, pick a real problem track, and build a demo in 24–36 hours at venues like SIH, T-Hub, or campus tech fests.',
            practicalTip:
              'Check our Hackathons & Locations tab for exact campus addresses, dates, and team rules before registering.',
            linkedCampusTab: 'hackathons',
            aiPrompt:
              'I am a B.Tech student joining my very first hackathon. Give me a step-by-step checklist for my team.',
          },
          {
            id: 'sw-7',
            title: 'Apply to verified free or stipend-paid internships',
            timeframe: 'B.Tech Years 2–4',
            stageTag: 'college_btech',
            summary:
              'Use trusted portals like AICTE Internship Portal, govt programs, or college placement cells—never pay money for an internship.',
            practicalTip:
              'Check the Reliable Internships safety checklist before sharing documents or accepting any offer.',
            linkedCampusTab: 'internships',
            aiPrompt:
              'How does a B.Tech or Diploma student prepare for a first verified internship without falling for scams?',
          },
        ],
      },
    ],
  },
  {
    id: 'core_engineering',
    title: 'Core Engineering & Design (ECE, Mechanical, Civil, Robotics)',
    areaId: 'engineering_design',
    whoIsThisFor: 'Students who enjoy physics, machines, circuits, buildings, or hands-on making',
    overview:
      'Explore how builders design safe bridges, robots, EVs, and smart hardware—from Class 10 curiosity through B.Tech or Polytechnic workshops.',
    switchFlexibilityNote:
      'Many core engineering students also learn software/CAD tools or switch into product design and renewable energy.',
    phases: [
      {
        id: 'ce-p1',
        phaseLabel: 'Phase 01',
        title: 'Hands-On Curiosity (After Class 10)',
        subtitle: 'Test how structures, circuits, and everyday machines behave',
        steps: [
          {
            id: 'ce-1',
            title: 'Experiment with structures & budget trade-offs',
            timeframe: '1–2 weeks · Beginner',
            stageTag: 'after_10',
            summary:
              'Learn why triangles hold weight better than squares and how engineers balance cost vs safety.',
            practicalTip:
              'Play the "Build a Bridge Under Budget" mission right here in FutureQuest.',
            linkedMissionId: 'bridge',
            aiPrompt:
              'What makes Civil, Mechanical, or Robotics engineering different from Software engineering?',
          },
          {
            id: 'ce-2',
            title: 'Sketch & inspect one everyday machine at home',
            timeframe: 'Weekend activity',
            stageTag: 'after_10',
            summary:
              'Draw how a bicycle brake, water pump, or ceiling fan moves parts and uses power.',
            practicalTip:
              'Keep a simple "how things work" notebook with 3 questions a week.',
            aiPrompt:
              'Give me fun weekend hardware or mechanical mini-experiments I can try safely at home.',
          },
        ],
      },
      {
        id: 'ce-p2',
        phaseLabel: 'Phase 02',
        title: 'Maths, Physics & Workshop Foundation (Class 11–12 / Diploma)',
        subtitle: 'Strengthen core concepts and drafting skills',
        steps: [
          {
            id: 'ce-3',
            title: 'Choose Class 11–12 (PCM) or Diploma in ECE / Mech / Civil',
            timeframe: '2–3 years',
            stageTag: 'class_11_12',
            summary:
              'PCM prepares you for B.Tech entrance paths; Polytechnic lets you spend time in machine shops and electronics labs early.',
            practicalTip:
              'Ask a senior or visit a local polytechnic/engineering lab day if your school arranges one.',
            linkedCampusTab: 'seniors',
            aiPrompt:
              'What subjects matter most in Class 11–12 if I like Robotics, EVs, or Architecture?',
          },
        ],
      },
      {
        id: 'ce-p3',
        phaseLabel: 'Phase 03',
        title: 'B.Tech Labs, Hardware Hackathons & Plant Internships',
        subtitle: 'Combine CAD, microcontrollers, and field testing',
        steps: [
          {
            id: 'ce-4',
            title: 'Learn CAD drafting or starter microcontrollers (Arduino / ESP32)',
            timeframe: 'B.Tech / Diploma Years 1–2',
            stageTag: 'college_btech',
            summary:
              'Design 3D parts or wire simple sensor circuits for smart campus and robotics tracks.',
            practicalTip:
              'Join your college robotics, SAE, or IEEE student chapter in Year 1.',
            linkedCampusTab: 'colleges',
            aiPrompt:
              'What practical tools should a 1st-year B.Tech ECE or Mechanical student learn alongside college classes?',
          },
          {
            id: 'ce-5',
            title: 'Compete in Hardware Hackathons & Robotics Fests',
            timeframe: 'B.Tech / Diploma Years 1–4',
            stageTag: 'college_btech',
            summary:
              'Try SIH Hardware Edition, COEP MindSpark, or IIT Madras Shaastra hardware tracks with a multidisciplinary team.',
            practicalTip:
              'Always review hardware voltage/safety rules and bring spare sensors and fuses.',
            linkedCampusTab: 'hackathons',
            aiPrompt:
              'How do core engineering students prepare for hardware hackathons like Smart India Hackathon?',
          },
        ],
      },
    ],
  },
  {
    id: 'polytechnic_diploma',
    title: 'Polytechnic & Skill-First Diploma Pathway',
    areaId: 'engineering_design',
    whoIsThisFor: 'Class 10 finishers who prefer practical labs & workshops over heavy theory',
    overview:
      'A clear roadmap for students choosing a 3-year Polytechnic Diploma or ITI trade directly after Class 10—with options for early jobs OR lateral entry into B.Tech 2nd year.',
    switchFlexibilityNote:
      'After a 3-year Polytechnic Diploma, you can enter industry directly OR join B.Tech in 2nd year via lateral entry exams (like ECET).',
    phases: [
      {
        id: 'pd-p1',
        phaseLabel: 'Phase 01',
        title: 'Understand Diploma vs Class 11–12 (After Class 10)',
        subtitle: 'Check whether hands-on learning fits you better',
        steps: [
          {
            id: 'pd-1',
            title: 'Compare Polytechnic Diploma vs Class 11–12 honestly',
            timeframe: '1–2 weeks · Decision check',
            stageTag: 'after_10',
            summary:
              'Polytechnic focuses ~60% on labs, drawings, and workshops right away, whereas Class 11–12 focuses on board and competitive exam theory.',
            practicalTip:
              'Read the myth-busting exercises and senior diploma stories before deciding.',
            linkedMissionId: 'myth_buster',
            aiPrompt:
              'Is Polytechnic Diploma after Class 10 good, and can I still do B.Tech later?',
          },
          {
            id: 'pd-2',
            title: 'Check state polytechnic entrance (POLYCET) & recognized colleges',
            timeframe: 'After Class 10 exams',
            stageTag: 'after_10',
            summary:
              'Look for AICTE-approved government or reputable private polytechnics with real lab equipment.',
            practicalTip:
              'Verify fee rules and workshop hours with your parents and state portal.',
            linkedCampusTab: 'colleges',
            aiPrompt:
              'How should a Class 10 student pick a good Polytechnic branch and college?',
          },
        ],
      },
      {
        id: 'pd-p2',
        phaseLabel: 'Phase 02',
        title: '3-Year Diploma Labs, Mini-Projects & Industrial Training',
        subtitle: 'Build practical proof of skill every semester',
        steps: [
          {
            id: 'pd-3',
            title: 'Complete hands-on semester projects & industrial visits',
            timeframe: 'Diploma Years 1–3',
            stageTag: 'class_11_12',
            summary:
              'Document every circuit, CAD drawing, or mini-app you build in lab sessions.',
            practicalTip:
              'Diploma students are eligible for many hackathons too—check Hackathons & Locations!',
            linkedCampusTab: 'hackathons',
            aiPrompt:
              'What internships or hackathons can a Polytechnic Diploma student join?',
          },
        ],
      },
      {
        id: 'pd-p3',
        phaseLabel: 'Phase 03',
        title: 'Next Step: Technician Role OR B.Tech Lateral Entry',
        subtitle: 'Keep both career and degree doors open',
        steps: [
          {
            id: 'pd-4',
            title: 'Choose between Junior Engineer / Apprenticeship or B.Tech 2nd Year',
            timeframe: 'Final Year Diploma',
            stageTag: 'college_btech',
            summary:
              'Apply for NATS apprenticeships / PSUs for early income, or write state lateral entry (ECET) to enter B.Tech directly in 2nd year.',
            practicalTip:
              'Use verified government apprenticeship and AICTE portals only.',
            linkedCampusTab: 'internships',
            aiPrompt:
              'After a Polytechnic Diploma, how do I decide between taking a job/apprenticeship vs B.Tech lateral entry?',
          },
        ],
      },
    ],
  },
  {
    id: 'health_medicine',
    title: 'Health, Medicine & Allied Life Sciences Roadmap',
    areaId: 'health_life',
    whoIsThisFor: 'Students interested in Biology, patient care, pharmacy, nutrition, or biotech',
    overview:
      'Healthcare is much broader than only MBBS—explore Medicine, Nursing, Pharmacy, Physiotherapy, Lab Tech, and BioTech calmly step by step.',
    switchFlexibilityNote:
      'With Biology (PCB/BiPC), you can explore clinical care, research labs, psychology, nutrition, or even healthcare technology.',
    phases: [
      {
        id: 'hm-p1',
        phaseLabel: 'Phase 01',
        title: 'Discover Healthcare Roles (After Class 10)',
        subtitle: 'See how doctors, nurses, therapists, and lab scientists team up',
        steps: [
          {
            id: 'hm-1',
            title: 'Practise careful observation & evidence checking',
            timeframe: '1–2 weeks · Beginner',
            stageTag: 'after_10',
            summary:
              'Healthcare depends on noticing small clues accurately before jumping to conclusions.',
            practicalTip:
              'Try the "Solve the Garden Mystery" mission to practise separating observation from guesses.',
            linkedMissionId: 'evidence',
            aiPrompt:
              'Besides MBBS doctor, what respected careers exist in Health and Life Sciences after BiPC?',
          },
        ],
      },
      {
        id: 'hm-p2',
        phaseLabel: 'Phase 02',
        title: 'Class 11–12 Biology Foundation & Skill Exposure',
        subtitle: 'Build Biology & Chemistry understanding without burnout',
        steps: [
          {
            id: 'hm-2',
            title: 'Take PCB / BiPC (or keep Maths + Bio if unsure)',
            timeframe: 'Class 11–12',
            stageTag: 'class_11_12',
            summary:
              'Biology, Chemistry, and Physics open MBBS, BDS, B.Sc Nursing, B.Pharm, Physiotherapy, and Biotech.',
            practicalTip:
              'Read senior health student stories to see what a typical week actually feels like.',
            linkedCampusTab: 'seniors',
            aiPrompt:
              'Should I take BiPC or keep Maths too (PCMB) after Class 10 if I like Biology and Tech?',
          },
        ],
      },
      {
        id: 'hm-p3',
        phaseLabel: 'Phase 03',
        title: 'Degree, Clinical Labs & Health Volunteering',
        subtitle: 'Turn science learning into real patient or lab impact',
        steps: [
          {
            id: 'hm-3',
            title: 'Explore hospital volunteering, biotech labs & HealthTech tracks',
            timeframe: 'College Years 1–4',
            stageTag: 'college_btech',
            summary:
              'Participate in community health camps, BioTech hackathons, or verified research internships.',
            practicalTip:
              'HealthTech and BioTech problem tracks appear in national hackathons like SIH and Shaastra.',
            linkedCampusTab: 'internships',
            aiPrompt:
              'How can life-science or BioTech students find safe internships and student projects?',
          },
        ],
      },
    ],
  },
  {
    id: 'commerce_business',
    title: 'Commerce, Finance & Business Builder Roadmap',
    areaId: 'business_finance',
    whoIsThisFor: 'Students curious about shops, startups, accounting, economics, or management',
    overview:
      'Learn how money flows, how teams plan budgets, and how Commerce leads to CA, BBA/MBA, FinTech, banking, or building your own venture.',
    switchFlexibilityNote:
      'Commerce students can also add data analysis, coding, or digital marketing skills—business needs clear communicators from every background.',
    phases: [
      {
        id: 'cb-p1',
        phaseLabel: 'Phase 01',
        title: 'Understand Money & Mini Ventures (After Class 10)',
        subtitle: 'Test business thinking in a fun, zero-risk way',
        steps: [
          {
            id: 'cb-1',
            title: 'Test pricing, supplies, and profit trade-offs',
            timeframe: '1 week · Beginner',
            stageTag: 'after_10',
            summary:
              'Discover the difference between revenue (cash coming in) and profit (what stays after costs).',
            practicalTip:
              'Play "Run a Mini Stall" in the Games Hub to test weather changes and pricing choices.',
            linkedMissionId: 'business',
            aiPrompt:
              'Do you need to be a maths genius to take Commerce after Class 10?',
          },
        ],
      },
      {
        id: 'cb-p2',
        phaseLabel: 'Phase 02',
        title: 'Commerce Subjects & Real-World Literacy (Class 11–12)',
        subtitle: 'Accountancy, Economics, Business Studies & Spreadsheets',
        steps: [
          {
            id: 'cb-2',
            title: 'Master Accountancy, Business Studies & Economics basics',
            timeframe: 'Class 11–12',
            stageTag: 'class_11_12',
            summary:
              'Learn how balance sheets, taxes, supply-demand, and business decisions actually work.',
            practicalTip:
              'Practice making a simple monthly household or event budget in Google Sheets or Excel.',
            linkedCampusTab: 'seniors',
            aiPrompt:
              'What is the difference between MEC and CEC in Commerce, and what careers open after Class 12?',
          },
        ],
      },
      {
        id: 'cb-p3',
        phaseLabel: 'Phase 03',
        title: 'College Degrees, FinTech Hackathons & Verified Internships',
        subtitle: 'B.Com, BBA, Economics, CA/CMA, or Product Management',
        steps: [
          {
            id: 'cb-3',
            title: 'Join college E-Cells, case competitions & FinTech teams',
            timeframe: 'College Years 1–3',
            stageTag: 'college_btech',
            summary:
              'Team up with B.Tech and Design peers in E-Summit or FinTech hackathons as the product/business lead.',
            practicalTip:
              'Every hackathon team needs someone who understands users, pricing, and clear pitching.',
            linkedCampusTab: 'hackathons',
            aiPrompt:
              'How can Commerce or BBA students take part in college hackathons and business competitions?',
          },
        ],
      },
    ],
  },
  {
    id: 'arts_design_media',
    title: 'Arts, UI/UX Design & Digital Media Roadmap',
    areaId: 'arts_media',
    whoIsThisFor: 'Students who love drawing, visual storytelling, video, interfaces, or architecture',
    overview:
      'Turn creativity into real-world impact—from sketching and storytelling after Class 10 to UI/UX design, animation, architecture, or creative tech.',
    switchFlexibilityNote:
      'Students from ANY Class 11–12 stream (Arts, Commerce, or Science) can apply to most Design (NID/UCEED) and Media programs.',
    phases: [
      {
        id: 'ad-p1',
        phaseLabel: 'Phase 01',
        title: 'Build Your Observation & Sketch Habit (After Class 10)',
        subtitle: 'Great designers start by noticing how people use everyday things',
        steps: [
          {
            id: 'ad-1',
            title: 'Redesign one everyday school item or app screen on paper',
            timeframe: '1–2 weeks · Beginner',
            stageTag: 'after_10',
            summary:
              'Pick something annoying—like a confusing school notice or awkward water bottle—and sketch 2 ways to make it easier to use.',
            practicalTip:
              'Play "A Day in This Stream" to explore creative routines alongside other paths.',
            linkedMissionId: 'stream_day',
            aiPrompt:
              'How do I build a beginner portfolio in Design or Arts right after Class 10?',
          },
        ],
      },
      {
        id: 'ad-p2',
        phaseLabel: 'Phase 02',
        title: 'Stream Choice & Creative Portfolio Prep (Class 11–12)',
        subtitle: 'Keep doors open for B.Des, Architecture, Media, or Digital Design',
        steps: [
          {
            id: 'ad-2',
            title: 'Create 8–10 small creative pieces (sketches, posters, UI mockups)',
            timeframe: 'Class 11–12',
            stageTag: 'class_11_12',
            summary:
              'Design colleges look at how clearly you solve problems visually, not expensive software.',
            practicalTip:
              'Note: Architecture (B.Arch) normally requires Maths in Class 11–12, while B.Des welcomes all streams.',
            linkedCampusTab: 'seniors',
            aiPrompt:
              'What is the difference between B.Des (Design) and B.Arch (Architecture) after Class 12?',
          },
        ],
      },
      {
        id: 'ad-p3',
        phaseLabel: 'Phase 03',
        title: 'Design Sprints, Hackathons & Paid Creative Internships',
        subtitle: 'Collaborate with developers and storytellers on live products',
        steps: [
          {
            id: 'ad-3',
            title: 'Join UI/UX tracks in college hackathons & verified studios',
            timeframe: 'College Years 1–4',
            stageTag: 'college_btech',
            summary:
              'Designers are in high demand at hackathons to craft user flows, prototypes, and demo stories.',
            practicalTip:
              'Look for UI/UX & Product Design tracks in Bengaluru, Hyderabad, and Delhi NCR hackathons.',
            linkedCampusTab: 'hackathons',
            aiPrompt:
              'What free design tools and internships should a beginner UI/UX student look for?',
          },
        ],
      },
    ],
  },
  {
    id: 'humanities_law',
    title: 'Humanities, Law, Journalism & Public Policy Roadmap',
    areaId: 'humanities_social',
    whoIsThisFor: 'Students who enjoy reading, debating, history, psychology, writing, or fairness',
    overview:
      'Explore how writers, lawyers, psychologists, educators, and civil servants shape communities—and how Humanities opens strong modern careers.',
    switchFlexibilityNote:
      'Humanities skills—research, clear writing, persuasion, and empathy—connect strongly to Law, Policy, UX Research, and Management.',
    phases: [
      {
        id: 'hl-p1',
        phaseLabel: 'Phase 01',
        title: 'Question Assumptions & Check Evidence (After Class 10)',
        subtitle: 'Bust common myths about Humanities & Arts streams',
        steps: [
          {
            id: 'hl-1',
            title: 'Test myths vs facts about Humanities and career options',
            timeframe: '1 week · Beginner',
            stageTag: 'after_10',
            summary:
              'Arts and Humanities are not "last resort" streams—they power Law, Journalism, Psychology, Design Research, and Civil Services.',
            practicalTip:
              'Try the "Stream Myth Buster" game and read Humanities senior stories.',
            linkedMissionId: 'myth_buster',
            aiPrompt:
              'What strong careers can a Humanities / Arts student pursue after Class 12?',
          },
        ],
      },
      {
        id: 'hl-p2',
        phaseLabel: 'Phase 02',
        title: 'Class 11–12 Humanities & Communication Practice',
        subtitle: 'History, Political Science, Psychology, Sociology, or Economics',
        steps: [
          {
            id: 'hl-2',
            title: 'Join school debates, newsletters, or reading clubs',
            timeframe: 'Class 11–12',
            stageTag: 'class_11_12',
            summary:
              'Writing clear summaries and listening to different viewpoints builds real confidence for CLAT/CUET and interviews.',
            practicalTip:
              'Try writing a 250-word balanced article on a local school or community issue.',
            linkedCampusTab: 'seniors',
            aiPrompt:
              'How does a student prepare calmly for Law (CLAT) or Psychology alongside Class 11–12?',
          },
        ],
      },
      {
        id: 'hl-p3',
        phaseLabel: 'Phase 03',
        title: 'College Research, Civic Internships & Policy Projects',
        subtitle: 'Apply critical thinking to real social & civic challenges',
        steps: [
          {
            id: 'hl-3',
            title: 'Apply to verified NGO, civic-tech, or journalism internships',
            timeframe: 'College Years 1–3',
            stageTag: 'college_btech',
            summary:
              'Work on field surveys, legal aid clinics, or CivicTech hackathon teams.',
            practicalTip:
              'Prefer transparent government, university, or verified NGO portals with clear supervisor details.',
            linkedCampusTab: 'internships',
            aiPrompt:
              'Where can BA, Law, or Social Science students find reliable, scam-free internships?',
          },
        ],
      },
    ],
  },
  {
    id: 'environment_agritech',
    title: 'Environment, Sustainability & AgriTech Roadmap',
    areaId: 'environment_agriculture',
    whoIsThisFor: 'Students who care about nature, clean energy, water, climate, or smart farming',
    overview:
      'Connect science, biology, or engineering with protecting ecosystems—from soil and water testing to solar energy and AgriTech drones/sensors.',
    switchFlexibilityNote:
      'You can enter sustainability through Biology/Agriculture, Civil/Environmental B.Tech, or Environmental Policy.',
    phases: [
      {
        id: 'ea-p1',
        phaseLabel: 'Phase 01',
        title: 'Observe Local Nature & Water Systems (After Class 10)',
        subtitle: 'Notice real environmental clues around your neighbourhood',
        steps: [
          {
            id: 'ea-1',
            title: 'Practise scientific observation on soil, plants, or water',
            timeframe: '1–2 weeks · Beginner',
            stageTag: 'after_10',
            summary:
              'Learn to test causes patiently instead of guessing when plants or water systems struggle.',
            practicalTip:
              'Play "Solve the Garden Mystery" in the Games Hub to experience environmental problem solving.',
            linkedMissionId: 'evidence',
            aiPrompt:
              'What careers exist in Environment, Clean Energy, and AgriTech after Class 10?',
          },
        ],
      },
      {
        id: 'ea-p2',
        phaseLabel: 'Phase 02',
        title: 'Choose Science, Agri, or Poly/Tech Foundations (Class 11–12)',
        subtitle: 'Pick Biology, Physics/Chemistry, or Geography depending on focus',
        steps: [
          {
            id: 'ea-2',
            title: 'Explore B.Sc Agriculture, Environmental Science, or Renewable B.Tech',
            timeframe: 'Class 11–12',
            stageTag: 'class_11_12',
            summary:
              'BiPC leads to Agriculture & Ecology; MPC leads to Environmental, Water, and Solar Engineering.',
            practicalTip:
              'Look into school eco-clubs or local citizen-science bird/tree counts.',
            aiPrompt:
              'Should I pick BiPC or MPC if I want to work on Climate Tech or Sustainability?',
          },
        ],
      },
      {
        id: 'ea-p3',
        phaseLabel: 'Phase 03',
        title: 'Climate Hackathons, Solar Labs & Field Internships',
        subtitle: 'Build real solutions for farms, cities, and clean water',
        steps: [
          {
            id: 'ea-3',
            title: 'Build a Climate Tech or AgriTech project at a student hackathon',
            timeframe: 'College / B.Tech Years 1–4',
            stageTag: 'college_btech',
            summary:
              'Smart irrigation, waste sorting, and clean-energy tracks appear at SIH, Bengaluru Open Build, and IIT fests.',
            practicalTip:
              'Pair up with one hardware or software friend to turn environmental knowledge into a working prototype.',
            linkedCampusTab: 'hackathons',
            aiPrompt:
              'Suggest practical Climate Tech or AgriTech hackathon project ideas for college students.',
          },
        ],
      },
    ],
  },
];

export function getSuggestedRoadmapId(profile: UserProfile): RoadmapTrackId {
  if (profile.educationLevel === 'Polytechnic / Diploma Student') {
    return 'polytechnic_diploma';
  }
  if (profile.educationLevel === 'B.Tech / Engineering Student') {
    if (profile.hobbies.includes('building_experimenting')) {
      return 'core_engineering';
    }
    return 'software_btech';
  }
  if (
    profile.subjects.includes('computer_studies') ||
    profile.hobbies.includes('computers_tech')
  ) {
    return 'software_btech';
  }
  if (
    profile.subjects.includes('business_economics') ||
    profile.hobbies.includes('organizing_leading')
  ) {
    return 'commerce_business';
  }
  if (
    profile.subjects.includes('art_design') ||
    profile.hobbies.includes('drawing_making')
  ) {
    return 'arts_design_media';
  }
  if (profile.hobbies.includes('nature_environment')) {
    return 'environment_agritech';
  }
  if (
    profile.subjects.includes('social_studies') ||
    profile.subjects.includes('languages') ||
    profile.hobbies.includes('writing_expressing')
  ) {
    return 'humanities_law';
  }
  if (profile.hobbies.includes('helping_teaching')) {
    return 'health_medicine';
  }
  if (
    profile.subjects.includes('mathematics') ||
    profile.hobbies.includes('building_experimenting')
  ) {
    return 'core_engineering';
  }
  return 'software_btech';
}

export function getRoadmapByAreaId(areaId: ExplorationAreaId): RoadmapTrackId {
  switch (areaId) {
    case 'science_tech':
      return 'software_btech';
    case 'engineering_design':
      return 'core_engineering';
    case 'health_life':
      return 'health_medicine';
    case 'business_finance':
      return 'commerce_business';
    case 'arts_media':
      return 'arts_design_media';
    case 'humanities_social':
      return 'humanities_law';
    case 'environment_agriculture':
      return 'environment_agritech';
    case 'education_helping':
      return 'humanities_law';
    default:
      return 'software_btech';
  }
}
