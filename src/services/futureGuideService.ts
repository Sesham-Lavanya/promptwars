import { ChatMessage, CareerPassportState, UserProfile } from '../types/futurequest';

export interface FutureGuideReply {
  text: string;
  followUpSuggestions: string[];
  isLiveAI: boolean;
}

export interface FutureGuideProvider {
  generateReply(
    question: string,
    history: ChatMessage[],
    profile: UserProfile,
    passport: CareerPassportState
  ): Promise<FutureGuideReply>;
  speakText(text: string): Promise<{ audioBase64: string; mimeType: string }>;
  transcribeAudio(base64Audio: string, mimeType: string): Promise<string>;
}

export class ApiFutureGuideProvider implements FutureGuideProvider {
  async generateReply(
    question: string,
    history: ChatMessage[],
    profile: UserProfile,
    passport: CareerPassportState
  ): Promise<FutureGuideReply> {
    const response = await fetch('/api/futureguide', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question,
        history: history.slice(-8).map((m) => ({
          sender: m.sender,
          text: m.text,
        })),
        profile: {
          name: profile.name,
          educationLevel: profile.educationLevel,
          subjects: profile.subjects,
          exploreAllSubjects: profile.exploreAllSubjects,
          hobbies: profile.hobbies,
          exploredAreas: passport.exploredAreaIds,
          completedMissions: passport.completedMissions.map((m) => m.missionId),
        },
      }),
    });

    const data = (await response.json().catch(() => ({}))) as {
      reply?: string;
      followUpSuggestions?: string[];
      error?: string;
    };

    if (!response.ok) {
      throw new Error(
        data.error ||
          'FutureGuide AI could not respond right now. Please try again in a moment.'
      );
    }

    return {
      text:
        data.reply ||
        'I am here to help you explore calmly. Could you try asking that again?',
      followUpSuggestions: Array.isArray(data.followUpSuggestions)
        ? data.followUpSuggestions
        : [],
      isLiveAI: true,
    };
  }

  async speakText(
    text: string
  ): Promise<{ audioBase64: string; mimeType: string }> {
    const response = await fetch('/api/futureguide/speak', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });

    const data = (await response.json().catch(() => ({}))) as {
      audioBase64?: string;
      mimeType?: string;
      error?: string;
    };

    if (!response.ok || !data.audioBase64) {
      throw new Error(
        data.error || 'Could not generate AI voice audio right now.'
      );
    }

    return {
      audioBase64: data.audioBase64,
      mimeType: data.mimeType || 'audio/wav',
    };
  }

  async transcribeAudio(
    base64Audio: string,
    mimeType: string
  ): Promise<string> {
    const response = await fetch('/api/futureguide/transcribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ audioBase64: base64Audio, mimeType }),
    });

    const data = (await response.json().catch(() => ({}))) as {
      transcript?: string;
      error?: string;
    };

    if (!response.ok) {
      throw new Error(
        data.error || 'Could not transcribe your voice message right now.'
      );
    }

    return (data.transcript || '').trim();
  }
}

export const futureGuideService: FutureGuideProvider =
  new ApiFutureGuideProvider();
