import { EXPLORATION_AREAS } from '../data/areasData';
import { HOBBY_OPTIONS, SUBJECT_OPTIONS } from '../data/onboardingData';
import { RecommendedArea, UserProfile } from '../types/futurequest';

export function getPersonalizedRecommendations(profile: UserProfile): RecommendedArea[] {
  const activeSubjects = profile.exploreAllSubjects
    ? SUBJECT_OPTIONS.map((s) => s.id).filter(
        (s): s is Exclude<typeof s, 'not_sure'> => s !== 'not_sure'
      )
    : profile.subjects.filter(
        (s): s is Exclude<typeof s, 'not_sure'> => s !== 'not_sure'
      );

  const activeHobbies = profile.hobbies.filter(
    (h): h is Exclude<typeof h, 'still_discovering'> =>
      h !== 'still_discovering'
  );
  const isOpenOrUnsure =
    profile.exploreAllSubjects ||
    profile.subjects.includes('not_sure') ||
    (activeSubjects.length === 0 && activeHobbies.length === 0) ||
    profile.hobbies.includes('still_discovering');

  const scored: RecommendedArea[] = EXPLORATION_AREAS.map((area) => {
    const matchedSubjects = area.relatedSubjectIds.filter((s) =>
      activeSubjects.some((a) => a === s)
    );
    const matchedHobbies = area.relatedHobbyIds.filter((h) =>
      activeHobbies.some((a) => a === h)
    );

    const reasons: string[] = [];

    if (matchedSubjects.length > 0 && !profile.exploreAllSubjects) {
      const subjectNames = matchedSubjects
        .map((id) => SUBJECT_OPTIONS.find((s) => s.id === id)?.label ?? id)
        .join(' and ');
      reasons.push(`You showed curiosity about ${subjectNames}.`);
    }

    if (matchedHobbies.length > 0) {
      const hobbyNames = matchedHobbies
        .slice(0, 2)
        .map((id) => {
          const full = HOBBY_OPTIONS.find((h) => h.id === id)?.label ?? id;
          return full.charAt(0).toLowerCase() + full.slice(1);
        })
        .join(' and ');
      reasons.push(`You enjoy ${hobbyNames}.`);
    }

    if (reasons.length === 0) {
      reasons.push(
        isOpenOrUnsure
          ? 'Included as a balanced starting point while you explore different possibilities.'
          : 'Suggested as an extra pathway that connects well with everyday school skills.'
      );
    }

    const matchCount = matchedSubjects.length * 2 + matchedHobbies.length;
    return {
      area,
      reasons,
      matchCount,
    };
  });

  scored.sort((a, b) => b.matchCount - a.matchCount);

  if (profile.exploreAllSubjects || (activeSubjects.length === 0 && activeHobbies.length === 0)) {
    return scored.slice(0, 4);
  }

  const strongMatches = scored.filter((item) => item.matchCount > 0);
  if (strongMatches.length >= 3) {
    return strongMatches.slice(0, 4);
  }

  return scored.slice(0, 4);
}
