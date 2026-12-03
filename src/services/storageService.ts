import { createEmptyAppState, createRiyaDemoState } from '../data/onboardingData';
import { AppState } from '../types/futurequest';

const STORAGE_KEY = 'futurequest_ai_demo_state_v1';

export function loadAppState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createEmptyAppState();
    }
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const empty = createEmptyAppState();
    return {
      profile: { ...empty.profile, ...(parsed.profile ?? {}) },
      passport: {
        ...empty.passport,
        ...(parsed.passport ?? {}),
        completedRoadmapSteps: Array.isArray(parsed.passport?.completedRoadmapSteps)
          ? parsed.passport.completedRoadmapSteps
          : [],
        reflections: {
          ...empty.passport.reflections,
          ...(parsed.passport?.reflections ?? {}),
        },
      },
      chatHistory:
        Array.isArray(parsed.chatHistory) && parsed.chatHistory.length > 0
          ? parsed.chatHistory
          : empty.chatHistory,
    };
  } catch {
    return createEmptyAppState();
  }
}

export function saveAppState(state: AppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

export function resetAppState(): AppState {
  const fresh = createEmptyAppState();
  saveAppState(fresh);
  return fresh;
}

export function loadRiyaSampleState(): AppState {
  const riya = createRiyaDemoState();
  saveAppState(riya);
  return riya;
}
