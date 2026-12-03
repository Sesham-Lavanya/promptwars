import { MissionId } from '../types/futurequest';

export interface MissionOverview {
  id: MissionId;
  title: string;
  subtitle: string;
  durationLabel: string;
  image: string;
  imageAlt: string;
  description: string;
  skillsPractised: string[];
  accentBg: string;
  accentText: string;
}

export const MISSIONS_OVERVIEW: MissionOverview[] = [
  {
    id: 'stream_day',
    title: 'Game 1: Design Your Day',
    subtitle: 'Interactive Stream Life Simulator',
    durationLabel: '3–4 mins · Choose your own path',
    image: '/src/assets/images/game_stream_simulator_1796222969119.jpg',
    imageAlt: 'Colorful board game path showing science, business, art, and investigation stations',
    description:
      'Step into a typical day inside Science Lab, Commerce Startup, Creative Design, or Polytechnic Workshop. Make choices at morning, lunch, and afternoon moments!',
    skillsPractised: [
      'Imagining real daily routines',
      'Comparing teamwork vs. solo focus',
      'Testing curiosity without pressure',
    ],
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-800',
  },
  {
    id: 'myth_buster',
    title: 'Game 2: Career Myth-Buster Show',
    subtitle: 'Rapid True-or-Myth Quiz Game',
    durationLabel: '2–3 mins · Instant streak & insights',
    image: '/src/assets/images/welcome_exploration_hero_1796221906765.jpg',
    imageAlt: 'Students exploring different books and tools together around a library table',
    description:
      'Test your instincts on 6 common rumors students hear after Class 10—like whether marks decide creativity or if Polytechnic blocks degrees.',
    skillsPractised: [
      'Questioning common career myths',
      'Understanding flexible pathways',
      'Building confidence in choices',
    ],
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-900',
  },
  {
    id: 'bridge',
    title: 'Mission A: Build a Bridge',
    subtitle: 'Engineering & Problem Solving',
    durationLabel: '3–4 mins · Live visual test',
    image: '/src/assets/images/mission_bridge_visual_1796221907131.jpg',
    imageAlt: 'Illustration of a footbridge spanning a gentle stream between two grassy banks',
    description:
      'A small footbridge is needed across a neighborhood stream. Choose a bridge shape and material, test different weights, and see how structures stay strong.',
    skillsPractised: [
      'Comparing materials and trade-offs',
      'Understanding how shapes share weight',
      'Testing ideas and learning from feedback',
    ],
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-800',
  },
  {
    id: 'business',
    title: 'Mission B: Plan a Mini Business',
    subtitle: 'Business, Math & Planning',
    durationLabel: '3–4 mins · Weekend stall simulator',
    image: '/src/assets/images/mission_business_visual_1796221907893.jpg',
    imageAlt: 'Illustration of a weekend student stall selling notebooks, lemon cooler, and potted herbs',
    description:
      'Try running a small weekend school stall. Pick a product, set your quantity and price, and watch how money comes in, goes out, and responds to weather.',
    skillsPractised: [
      'Tracking money in vs. money out',
      'Setting a fair price for customers',
      'Planning ahead for unexpected changes',
    ],
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-800',
  },
  {
    id: 'evidence',
    title: 'Mission C: Tell a Story with Evidence',
    subtitle: 'Observation, Research & Communication',
    durationLabel: '3–4 mins · Garden mystery game',
    image: '/src/assets/images/mission_evidence_visual_1796221908743.jpg',
    imageAlt: 'Illustration of a school garden with an overturned watering can, footprints, and a notebook',
    description:
      'The school garden watering can is tipped over and soil footprints lead across the path. Separate solid clues from guesswork and share a clear, fair summary.',
    skillsPractised: [
      'Separating facts from assumptions',
      'Spotting useful evidence',
      'Writing a clear, respectful explanation',
    ],
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-800',
  },
];

export interface BridgeShapeOption {
  id: 'flat_beam' | 'arch' | 'triangle_truss';
  name: string;
  plainExplanation: string;
  strengthRating: number;
  costNote: string;
}

export interface BridgeMaterialOption {
  id: 'bamboo_rope' | 'treated_timber' | 'steel_timber';
  name: string;
  plainExplanation: string;
  strengthBonus: number;
  weatherNote: string;
}

export interface BridgeLoadOption {
  id: 'walkers' | 'bicycles' | 'supply_cart';
  label: string;
  weightKg: number;
  requiredScore: number;
}

export const BRIDGE_SHAPES: BridgeShapeOption[] = [
  {
    id: 'flat_beam',
    name: 'Simple Flat Beam',
    plainExplanation:
      'A straight plank laid across the banks. Quick to build, bends in the middle under heavy weight.',
    strengthRating: 1,
    costNote: 'Lowest material use',
  },
  {
    id: 'arch',
    name: 'Curved Arch',
    plainExplanation:
      'Curves upward so weight pushes outward into the sturdy riverbanks instead of sagging downward.',
    strengthRating: 2,
    costNote: 'Medium material use',
  },
  {
    id: 'triangle_truss',
    name: 'Triangle Truss',
    plainExplanation:
      'Uses connected triangles along the sides. Triangles keep their shape firmly even when pushed hard.',
    strengthRating: 3,
    costNote: 'Uses extra struts for high stability',
  },
];

export const BRIDGE_MATERIALS: BridgeMaterialOption[] = [
  {
    id: 'bamboo_rope',
    name: 'Bamboo & Rope',
    plainExplanation:
      'Light, fast to tie together, and affordable—great for light foot traffic.',
    strengthBonus: 1,
    weatherNote: 'Needs periodic checks after heavy rain',
  },
  {
    id: 'treated_timber',
    name: 'Treated Timber Planks',
    plainExplanation:
      'Solid wooden beams that handle daily walking and bicycles comfortably.',
    strengthBonus: 2,
    weatherNote: 'Coated to resist moisture',
  },
  {
    id: 'steel_timber',
    name: 'Steel Frame + Wood Deck',
    plainExplanation:
      'Strong metal frame paired with grippy wooden planks for heavier carts.',
    strengthBonus: 3,
    weatherNote: 'Long-lasting in all seasons',
  },
];

export const BRIDGE_LOADS: BridgeLoadOption[] = [
  {
    id: 'walkers',
    label: 'Two Students Walking (120 kg)',
    weightKg: 120,
    requiredScore: 2,
  },
  {
    id: 'bicycles',
    label: 'Students with Bicycles (240 kg)',
    weightKg: 240,
    requiredScore: 4,
  },
  {
    id: 'supply_cart',
    label: 'Garden Soil Cart (400 kg)',
    weightKg: 400,
    requiredScore: 5,
  },
];

export interface BusinessProductOption {
  id: 'lemon_cooler' | 'notebooks' | 'herb_pots';
  name: string;
  costPerItem: number;
  suggestedPriceMin: number;
  suggestedPriceMax: number;
  defaultPrice: number;
  defaultQuantity: number;
  sunnyDemandFactor: number;
  rainyDemandFactor: number;
  tip: string;
}

export const BUSINESS_PRODUCTS: BusinessProductOption[] = [
  {
    id: 'lemon_cooler',
    name: 'Fresh Lemon Cooler (per cup)',
    costPerItem: 12,
    suggestedPriceMin: 15,
    suggestedPriceMax: 40,
    defaultPrice: 25,
    defaultQuantity: 30,
    sunnyDemandFactor: 0.95,
    rainyDemandFactor: 0.45,
    tip: 'Refreshing drinks sell fast on warm sunny afternoons, but leftover juice cannot be stored for next week.',
  },
  {
    id: 'notebooks',
    name: 'Handmade Sketchbooks (per book)',
    costPerItem: 35,
    suggestedPriceMin: 40,
    suggestedPriceMax: 90,
    defaultPrice: 60,
    defaultQuantity: 20,
    sunnyDemandFactor: 0.8,
    rainyDemandFactor: 0.75,
    tip: 'Notebooks take more money upfront to make, but any unsold books stay good for the next event!',
  },
  {
    id: 'herb_pots',
    name: 'Potted Mint & Basil Saplings (per pot)',
    costPerItem: 25,
    suggestedPriceMin: 30,
    suggestedPriceMax: 75,
    defaultPrice: 45,
    defaultQuantity: 24,
    sunnyDemandFactor: 0.85,
    rainyDemandFactor: 0.65,
    tip: 'Plant lovers enjoy buying saplings even on cloudy days, as long as the price feels fair.',
  },
];

export interface EvidenceClue {
  id: string;
  statement: string;
  category: 'observation' | 'assumption';
  isUseful: boolean;
  explanation: string;
}

export const EVIDENCE_CLUES: EvidenceClue[] = [
  {
    id: 'clue_1',
    statement:
      'Muddy paw-like prints with 4 toe marks lead from the flowerbed to the fence gap.',
    category: 'observation',
    isUseful: true,
    explanation:
      'Direct observation! The print shape and path show what likely walked past the watering can.',
  },
  {
    id: 'clue_2',
    statement:
      'Someone in Class 9 said Ravi always forgets to put garden tools away.',
    category: 'assumption',
    isUseful: false,
    explanation:
      'This is hearsay/rumor about past habits—not direct evidence from today.',
  },
  {
    id: 'clue_3',
    statement:
      'The watering can tipped sideways toward the path, and damp soil spilled right beside the footprints.',
    category: 'observation',
    isUseful: true,
    explanation:
      'Direct physical evidence linking the tipped can to the moment the muddy prints were made.',
  },
  {
    id: 'clue_4',
    statement: 'The sunflowers on the noticeboard poster are painted yellow.',
    category: 'observation',
    isUseful: false,
    explanation:
      'True observation, but unrelated to how the watering can fell over!',
  },
  {
    id: 'clue_5',
    statement:
      'A tuft of short brown fur is caught on the low wooden fence gate near the prints.',
    category: 'observation',
    isUseful: true,
    explanation:
      'Concrete clue that supports the animal theory without blaming any student unfairly.',
  },
  {
    id: 'clue_6',
    statement:
      'Whoever did it must have been careless and running away fast.',
    category: 'assumption',
    isUseful: false,
    explanation:
      'This jumps to a conclusion about intent instead of sticking to what we can verify.',
  },
];

export interface EvidenceSummaryOption {
  id: string;
  text: string;
  isBalanced: boolean;
  feedback: string;
}

export const EVIDENCE_SUMMARIES: EvidenceSummaryOption[] = [
  {
    id: 'sum_dog',
    text: 'Based on the paw-shaped muddy prints, spilled soil beside the can, and brown fur on the fence gap, a small animal (such as a stray dog) likely bumped the watering can while passing through.',
    isBalanced: true,
    feedback:
      'Clear, fair, and evidence-backed! You connected three real observations without blaming anyone unfairly.',
  },
  {
    id: 'sum_blame',
    text: 'A careless student knocked over the watering can and ran away before class started.',
    isBalanced: false,
    feedback:
      'Careful—none of the physical clues show human shoe prints, and blaming someone without proof can be unfair.',
  },
  {
    id: 'sum_vague',
    text: 'Something happened in the garden near the noticeboard today.',
    isBalanced: false,
    feedback:
      'This avoids guessing, which is good—but adding the specific clues (footprints, fur, tipped can) makes your explanation much more helpful!',
  },
];

export interface StreamDayTrack {
  id: 'science_lab' | 'commerce_club' | 'design_studio' | 'polytechnic_workshop';
  title: string;
  subtitle: string;
  rounds: {
    timeOfDay: string;
    prompt: string;
    choices: {
      label: string;
      outcome: string;
      energyNote: string;
    }[];
  }[];
  takeaway: string;
}

export const STREAM_DAY_TRACKS: StreamDayTrack[] = [
  {
    id: 'science_lab',
    title: 'A Day in Science & Tech',
    subtitle: 'Experiments, curiosity, and teamwork',
    rounds: [
      {
        timeOfDay: '9:00 AM · Morning Lab',
        prompt:
          'Your simple water-filter experiment gives cloudy water on the first try. What do you do next?',
        choices: [
          {
            label: 'Change one layer (sand vs. charcoal) and test again',
            outcome:
              'Smart habit! Changing one thing at a time shows you exactly what cleared the water.',
            energyNote: '+Curiosity & Patience',
          },
          {
            label: 'Ask the lab partner beside you what worked for them',
            outcome:
              'Great teamwork! Comparing notes with peers often saves hours in real labs.',
            energyNote: '+Collaboration',
          },
        ],
      },
      {
        timeOfDay: '1:30 PM · Afternoon Club',
        prompt:
          'Your junior asks why you need Maths if you like Biology or Gadgets. How do you test an idea?',
        choices: [
          {
            label: 'Sketch a small chart showing plant growth over 7 days',
            outcome:
              'Visualizing numbers turns simple counting into clear discoveries.',
            energyNote: '+Data Thinking',
          },
          {
            label: 'Try a beginner sensor kit with a senior mentor',
            outcome:
              'Seeing a tiny LED blink when soil gets dry makes science feel alive!',
            energyNote: '+Hands-on Spark',
          },
        ],
      },
      {
        timeOfDay: '4:30 PM · Wrap-up',
        prompt: 'What felt most satisfying about this day?',
        choices: [
          {
            label: 'Figuring out WHY something worked or failed',
            outcome:
              'That detective mindset fits Science, Engineering, and Healthcare labs nicely.',
            energyNote: '+Problem Solving',
          },
          {
            label: 'Sharing the working result with classmates',
            outcome:
              'Explaining science clearly is a gift—great for teaching, tech, and writing.',
            energyNote: '+Communication',
          },
        ],
      },
    ],
    takeaway:
      'Science & Tech is less about memorizing formulas and more about testing questions calmly and learning from mistakes.',
  },
  {
    id: 'commerce_club',
    title: 'A Day in Commerce & Startup',
    subtitle: 'Planning, people, and practical numbers',
    rounds: [
      {
        timeOfDay: '9:30 AM · Morning Planning',
        prompt:
          'Your college commerce club gets ₹2,000 budget for an eco-book fair. Where do you start?',
        choices: [
          {
            label: 'List every expected cost first in a simple notebook',
            outcome:
              'Clear budgets stop last-minute surprises—every smart founder starts here.',
            energyNote: '+Financial Clarity',
          },
          {
            label: 'Survey 15 classmates to see what books they actually want',
            outcome:
              'Listening to buyers before spending a single rupee is real business wisdom!',
            energyNote: '+Customer Empathy',
          },
        ],
      },
      {
        timeOfDay: '1:00 PM · Stall Rush',
        prompt:
          'Two vendors offer bookmarks: one is cheaper, the other is handmade by local students. Which do you pick?',
        choices: [
          {
            label: 'Pick a small batch of both and watch which students prefer',
            outcome:
              'Testing small batches lowers risk while keeping fair options on the table.',
            energyNote: '+Smart Risk',
          },
          {
            label: 'Feature the local student craft with a clear story sign',
            outcome:
              'Good storytelling helps customers value quality, not just the lowest price.',
            energyNote: '+Marketing Sense',
          },
        ],
      },
      {
        timeOfDay: '4:30 PM · Tallying Up',
        prompt: 'At the end of the day, how do you measure success?',
        choices: [
          {
            label: 'Check money in minus expenses and note lessons for next time',
            outcome:
              'Clean accounting builds trust with partners and teams.',
            energyNote: '+Accountability',
          },
          {
            label: 'Thank volunteers and ask what felt chaotic to improve',
            outcome:
              'Great managers take care of people as well as numbers.',
            energyNote: '+Leadership',
          },
        ],
      },
    ],
    takeaway:
      'Commerce & Business blends everyday arithmetic, understanding people, and organizing teams—no heavy calculus needed!',
  },
  {
    id: 'design_studio',
    title: 'A Day in Arts, Media & Design',
    subtitle: 'Observing, creating, and communicating',
    rounds: [
      {
        timeOfDay: '9:30 AM · Morning Studio',
        prompt:
          'You are asked to redesign the school bus noticeboard so new students never miss their bus. First step?',
        choices: [
          {
            label: 'Watch students near the board to see where they get confused',
            outcome:
              'Real designers observe people first—good design solves real frustration!',
            energyNote: '+User Observation',
          },
          {
            label: 'Sketch 3 super-different paper layouts in 10 minutes',
            outcome:
              'Quick rough drafts free your creativity before picking colors.',
            energyNote: '+Visual Brainstorming',
          },
        ],
      },
      {
        timeOfDay: '2:00 PM · Feedback Circle',
        prompt:
          'A senior points out your poster text is too small to read from across the hallway.',
        choices: [
          {
            label: 'Make the bus route number 3x bigger and trim extra words',
            outcome:
              'Turning feedback into a clearer second draft is how pros level up.',
            energyNote: '+Iteration',
          },
          {
            label: 'Add color + clear route icons so even busy readers spot it',
            outcome:
              'Pairing color with icons helps everyone, including color-blind readers!',
            energyNote: '+Inclusive Design',
          },
        ],
      },
      {
        timeOfDay: '4:30 PM · Publishing',
        prompt: 'What excited you most today?',
        choices: [
          {
            label: 'Seeing a messy idea turn clean and helpful',
            outcome:
              'You enjoy turning confusion into clarity—valuable in media, UI, and architecture.',
            energyNote: '+Creative Clarity',
          },
          {
            label: 'Telling a story that made someone smile or understand',
            outcome:
              'Communication and empathy are at the heart of Arts & Media.',
            energyNote: '+Storytelling',
          },
        ],
      },
    ],
    takeaway:
      'Design and Media are open to students from ANY stream—curiosity about people and willingness to revise drafts matter most.',
  },
  {
    id: 'polytechnic_workshop',
    title: 'A Day in Polytechnic / Hands-On',
    subtitle: 'Real tools, workshops, and practical building',
    rounds: [
      {
        timeOfDay: '9:00 AM · Workshop Floor',
        prompt:
          'A solar-powered study lamp stops lighting up before the school demo. What is your move?',
        choices: [
          {
            label: 'Check battery connections and switch carefully step by step',
            outcome:
              'Calm troubleshooting finds 80% of real-world hardware glitches fast!',
            energyNote: '+Troubleshooting',
          },
          {
            label: 'Check the wiring diagram with a senior workshop instructor',
            outcome:
              'Reading diagrams alongside real parts builds strong technical confidence.',
            energyNote: '+Technical Reading',
          },
        ],
      },
      {
        timeOfDay: '1:30 PM · CAD & Build',
        prompt:
          'You need a sturdy stand to hold the solar panel at an angle toward the sun.',
        choices: [
          {
            label: 'Measure angles and cut recycled aluminum strips safely',
            outcome:
              'Practical geometry in action—suddenly school angles have a real job!',
            energyNote: '+Applied Craft',
          },
          {
            label: 'Test stability outdoors in a gentle breeze',
            outcome:
              'Testing outdoors catches balance issues early.',
            energyNote: '+Field Testing',
          },
        ],
      },
      {
        timeOfDay: '4:30 PM · Reflection',
        prompt: 'What felt best about workshop learning?',
        choices: [
          {
            label: 'Holding something working that I built with my own hands',
            outcome:
              'Hands-on Polytechnic and vocational courses give this joy every week!',
            energyNote: '+Maker Pride',
          },
          {
            label: 'Knowing I can still pursue a degree later if I want',
            outcome:
              'Yes! Lateral entry options let Diploma students step into degrees later too.',
            energyNote: '+Flexible Future',
          },
        ],
      },
    ],
    takeaway:
      'Polytechnic and skill courses straight after Class 10 let practical learners shine early while keeping future higher-study doors open.',
  },
];

export interface MythQuestion {
  id: string;
  statement: string;
  isMyth: boolean;
  answerLabel: 'Myth' | 'Fact';
  explanation: string;
}

export const MYTH_BUSTER_QUESTIONS: MythQuestion[] = [
  {
    id: 'm1',
    statement:
      'Only students who take Science in Class 11–12 can build successful careers or earn respect.',
    isMyth: true,
    answerLabel: 'Myth',
    explanation:
      'Total myth! Strong builders, leaders, designers, accountants, lawyers, journalists, and entrepreneurs thrive through Commerce, Humanities, Arts, and Polytechnic too.',
  },
  {
    id: 'm2',
    statement:
      'If you join a Polytechnic Diploma after Class 10, you can still pursue a B.Tech or higher degree later.',
    isMyth: false,
    answerLabel: 'Fact',
    explanation:
      'Fact! Many engineering colleges offer "lateral entry" directly into the 2nd year for Diploma graduates, so hands-on learning does not close degree doors.',
  },
  {
    id: 'm3',
    statement:
      'You must know how to code before choosing Computer Studies or Tech after Class 10.',
    isMyth: true,
    answerLabel: 'Myth',
    explanation:
      'Myth! Class 11 Computer Science and college first-year courses start from the basics. Curiosity and logical thinking matter far more than prior coding.',
  },
  {
    id: 'm4',
    statement:
      'Legitimate student internships never ask you to pay a registration or certificate fee.',
    isMyth: false,
    answerLabel: 'Fact',
    explanation:
      'Fact! Real internships either pay you a stipend or offer free learning/mentoring. Any listing demanding upfront money is a red flag.',
  },
  {
    id: 'm5',
    statement:
      'Once you pick a stream after Class 10, you can never switch fields in college.',
    isMyth: true,
    answerLabel: 'Myth',
    explanation:
      'Myth! Science students often switch to Commerce, Design, Law, or Media in college—and many degrees like BBA, BA, Law, and Design welcome students from any stream.',
  },
  {
    id: 'm6',
    statement:
      'Trying small weekend activities and talking to seniors helps more than memorizing career rankings.',
    isMyth: false,
    answerLabel: 'Fact',
    explanation:
      'Fact! Hearing how seniors actually spend their week—and testing small hands-on tasks yourself—gives you honest clarity without pressure.',
  },
];
