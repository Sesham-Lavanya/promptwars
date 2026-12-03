import { getAreaById } from '../data/areasData';
import { UserProfile } from '../types/futurequest';

export interface SampleGuideReply {
  text: string;
  spokenText: string;
  followUpSuggestions: string[];
}

export function getSampleScriptedReply(
  question: string,
  profile: UserProfile
): SampleGuideReply {
  const q = question.toLowerCase();
  const studentName = profile.name.trim() || 'there';
  const hasMaths = profile.subjects.includes('mathematics');

  if (
    /^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q.trim()) ||
    q.includes('can you hear me') ||
    q.includes('who are you')
  ) {
    const text = `Hi ${studentName}! I can hear you clearly. I am FutureGuide, here in Sample Voice Demo mode to talk through any doubts you have after Class 10—whether it is about streams, diploma courses, college life, or talking with parents. What is on your mind right now?`;
    return {
      text,
      spokenText: text,
      followUpSuggestions: [
        'How do I pick between Science, Commerce, and Arts?',
        'My parents want Science, what should I do?',
        'What is a Polytechnic diploma?',
      ],
    };
  }

  if (
    q.includes('parent') ||
    q.includes('family') ||
    q.includes('father') ||
    q.includes('mother') ||
    q.includes('pressure') ||
    q.includes('convince')
  ) {
    const text = `Talking with parents can feel stressful when you are still figuring things out, ${studentName}. Parents usually worry about safety and stability, not because they want to ignore your interests. A good way to start is to show them two areas you explored in your Career Passport and ask, "Can we talk to a school teacher or senior together before deciding?" Which subject or area are you hoping to explore first?`;
    return {
      text,
      spokenText: text,
      followUpSuggestions: [
        'What if I change my mind after Class 11?',
        'How do I compare Class 11 streams?',
        'Can I switch streams after Class 12?',
      ],
    };
  }

  if (
    q.includes('change my mind') ||
    q.includes('switch') ||
    q.includes('mistake') ||
    q.includes('wrong stream') ||
    q.includes('later')
  ) {
    const text = `Yes, you can definitely switch paths later! After Class 12, many college degrees—like Business, Design, Journalism, Law, Teaching, and Hotel Management—welcome students from Science, Commerce, or Arts alike. Even Polytechnic students can enter degree engineering later. What stream are you thinking about right now?`;
    return {
      text,
      spokenText: text,
      followUpSuggestions: [
        'What is a Polytechnic diploma after Class 10?',
        'Which careers do not require coding?',
        'How do I check if an internship is safe?',
      ],
    };
  }

  if (
    q.includes('marks') ||
    q.includes('score') ||
    q.includes('percentage') ||
    q.includes('low') ||
    q.includes('weak') ||
    q.includes('fail') ||
    q.includes('smart enough')
  ) {
    const text = `Class 10 marks are only a snapshot of one set of exams—they do not measure your curiosity, creativity, or future potential, ${studentName}. Every stream and skill area rewards different strengths like organizing, listening, fixing things, or telling stories. Would you like to explore hands-on diploma options or creative and people-focused paths?`;
    return {
      text,
      spokenText: text,
      followUpSuggestions: [
        'What is a Polytechnic diploma after Class 10?',
        'Show me creative or people-focused paths',
        'How do I build skills in Class 11?',
      ],
    };
  }

  if (
    q.includes('unsure') ||
    q.includes('confused') ||
    q.includes('not sure') ||
    q.includes("don't know") ||
    q.includes('help me decide')
  ) {
    const text = `It is completely normal to feel unsure after Class 10, ${studentName}. Most people discover what they enjoy by trying small things, not by guessing everything in one day. Try playing one short mission in the Games Hub and reading two Senior Stories in Campus Hub, then talk it over with a teacher or parent. Do you lean more toward solving puzzles, creating things, or helping people?`;
    return {
      text,
      spokenText: text,
      followUpSuggestions: [
        'How do I pick between Science, Commerce, and Arts?',
        'What is a Polytechnic diploma after Class 10?',
        'What if I change my mind later?',
      ],
    };
  }

  if (
    q.includes('coding') ||
    q.includes('computer') ||
    q.includes('software') ||
    q.includes('tech') ||
    q.includes('ai')
  ) {
    const text = `You do not need to know coding in Class 10 to explore Science and Technology! Tech teams also need designers, researchers, writers, and problem-solvers who understand how people use tools. If you want to test whether logic puzzles feel fun without writing code, try "Mission A: Build a Bridge" or "Design Your Day". Have you tried computers at school before?`;
    return {
      text,
      spokenText: text,
      followUpSuggestions: [
        'What careers use computers without heavy coding?',
        'What is a Polytechnic diploma in Computers?',
        'How do I compare Class 11 streams?',
      ],
    };
  }

  if (
    q.includes('medical') ||
    q.includes('doctor') ||
    q.includes('biology') ||
    q.includes('health') ||
    q.includes('nursing') ||
    q.includes('pharmacy')
  ) {
    const text = `Health and Life Sciences is much bigger than just becoming a doctor! If you enjoy biology or caring for people, there are also great paths in Nursing, Physiotherapy, Pharmacy, Medical Lab Technology, Nutrition, and Psychology. Try checking our Health & Life Sciences area and read Senior Stories from allied health students. What part of health interests you most?`;
    return {
      text,
      spokenText: text,
      followUpSuggestions: [
        'Tell me about Nursing and Allied Health',
        'What if I like Biology without Maths?',
        'How do I volunteer safely at a clinic?',
      ],
    };
  }

  if (
    q.includes('fee') ||
    q.includes('money') ||
    q.includes('scholarship') ||
    q.includes('cost') ||
    q.includes('free') ||
    q.includes('government')
  ) {
    const text = `Budget is a very real question after Class 10! Government junior colleges, state polytechnics, ITIs, and central or state scholarships keep fees very low compared to private coaching. Also remember that real government portals like SWAYAM and Skill India Digital offer free learning courses. Would you like to check verified free opportunities in the Campus Hub?`;
    return {
      text,
      spokenText: text,
      followUpSuggestions: [
        'What is a Polytechnic diploma after Class 10?',
        'How do I check if an internship is safe?',
        'What colleges share honest reviews here?',
      ],
    };
  }

  if (
    q.includes('science') ||
    q.includes('commerce') ||
    q.includes('arts') ||
    q.includes('humanities') ||
    q.includes('stream') ||
    q.includes('pick') ||
    q.includes('choose')
  ) {
    const text = `Think of Class 11 and 12 streams as different toolkits, not permanent boxes:\n• Science explores nature, physics, chemistry, biology, and computing.\n• Commerce explores money, accounts, trade, and running businesses.\n• Arts & Humanities explores people, history, languages, design, and law.\nMany college courses welcome students from any stream! Which subjects do you feel most curious about right now?`;
    const spokenText = `Think of Class 11 and 12 streams as different toolkits, not permanent boxes. Science explores nature, physics, biology, and computing. Commerce explores money, accounts, and running businesses. And Arts or Humanities explores people, languages, design, and law. Many college degrees welcome students from any stream! Which subjects feel most interesting to you right now?`;
    return {
      text,
      spokenText,
      followUpSuggestions: [
        'What is a Polytechnic diploma after Class 10?',
        'What if I change my mind later?',
        'What do seniors wish they knew in Class 11?',
      ],
    };
  }

  if (
    q.includes('polytechnic') ||
    q.includes('diploma') ||
    q.includes('iti') ||
    q.includes('vocational')
  ) {
    const text = `After Class 10, instead of Class 11 and 12, some students join a 3-year Polytechnic Diploma for hands-on workshop and technical training in areas like civil, electronics, computers, or design. Later, many diploma students can join B.Tech 2nd year through lateral entry, or start practical work earlier. You can check local government polytechnics with your school teacher. Are you drawn to hands-on lab work?`;
    return {
      text,
      spokenText: text,
      followUpSuggestions: [
        'What paths use both Maths and hands-on building?',
        'What if I change my mind later?',
        'How do I talk to my parents about Polytechnic?',
      ],
    };
  }

  if (q.includes('internship') || q.includes('safe') || q.includes('scam')) {
    const text = `A reliable student internship NEVER asks you to pay money for registration, training kits, or certificates! Stick to official portals like AICTE, NATS, Skill India Digital, SWAYAM, or school-verified local clinics, libraries, and NGOs—all listed in our Campus Hub. Are you looking for a free certificate course or a local shadowing experience?`;
    return {
      text,
      spokenText: text,
      followUpSuggestions: [
        'How do I pick between Science, Commerce, and Arts?',
        'What do seniors wish they knew in Class 11?',
        'What if I am unsure after Class 10?',
      ],
    };
  }

  if (
    q.includes('hackathon') ||
    q.includes('b.tech') ||
    q.includes('btech') ||
    q.includes('venue') ||
    q.includes('where') && q.includes('conduct')
  ) {
    const text = `Hackathons are great for B.Tech, Diploma, and even curious Class 11–12 students to build a real idea in 24–48 hours with a team! You can check the Hackathons & Locations tab in Campus Hub to see venues across Hyderabad (T-Hub, Anurag University), Bengaluru (Electronics City / IIIT-B), Pune (COEP), Chennai (IIT Madras), Delhi NCR, and Smart India Hackathon nodal centers—plus add your own campus hackathon. Which city or theme are you looking for?`;
    return {
      text,
      spokenText: text,
      followUpSuggestions: [
        'How do beginners join a B.Tech hackathon?',
        'How do I check if an internship is safe?',
        'What colleges share honest reviews here?',
      ],
    };
  }

  if (q.includes('senior') || q.includes('college')) {
    const text = `Seniors often share two comforting truths: nobody has everything figured out on Day 1 of Class 11 or college, and joining one club or talking to teachers early matters more than stressing over labels. You can browse real student college voices and senior stories inside Campus Hub. Which stream or college life question are you curious about?`;
    return {
      text,
      spokenText: text,
      followUpSuggestions: [
        'How do I check if an internship is safe?',
        'What is a Polytechnic diploma after Class 10?',
        'How do I talk to my parents if I am unsure?',
      ],
    };
  }

  if (
    q.includes('maths') ||
    q.includes('drawing') ||
    q.includes('design') ||
    q.includes('building') ||
    q.includes('creative') ||
    q.includes('art')
  ) {
    const engArea = getAreaById('engineering_design');
    const text = `If you enjoy ${hasMaths ? 'Mathematics, ' : ''}drawing, or designing things, "${engArea.title}" and "Arts, Media, and Communication" are wonderful starting points! Architects, product designers, and animators blend creativity with practical problem solving. Try "Mission A: Build a Bridge" or "Design Your Day" to test how it feels. Do you prefer sketching ideas or building physical models?`;
    return {
      text,
      spokenText: text,
      followUpSuggestions: [
        'What is a Polytechnic diploma after Class 10?',
        'How do I pick between Science, Commerce, and Arts?',
        'What if I change my mind later?',
      ],
    };
  }

  const text = `That is a great doubt to bring up, ${studentName}! (Sample Voice Demo is active right now while Live Gemini billing is not enabled.) To explore this calmly, try comparing two areas in the app, playing a short mission, and writing your question in Career Passport to ask a teacher or parent. Could you tell me which subjects or activities you enjoy most?`;
  return {
    text,
    spokenText: text,
    followUpSuggestions: [
      'How do I pick between Science, Commerce, and Arts?',
      'What is a Polytechnic diploma after Class 10?',
      'How do I check if an internship is safe?',
    ],
  };
}
