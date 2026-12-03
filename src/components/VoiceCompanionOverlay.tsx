import {
  AlertCircle,
  Captions,
  Info,
  Mic,
  MicOff,
  PhoneOff,
  Send,
  Sparkles,
  Volume2,
  Waves,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getSampleScriptedReply } from '../services/sampleScriptedGuide';
import {
  CareerPassportState,
  ChatMessage,
  UserProfile,
} from '../types/futurequest';

interface VoiceCompanionOverlayProps {
  open: boolean;
  liveAvailable: boolean;
  modeNotice: string | null;
  profile: UserProfile;
  passport: CareerPassportState;
  onClose: () => void;
  onAppendMessages: (messages: ChatMessage[]) => void;
  onSwitchToDemoMode: () => void;
}

type VoicePhase =
  | 'connecting'
  | 'listening'
  | 'thinking'
  | 'speaking'
  | 'muted'
  | 'error';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal?: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex?: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function float32ToBase64Pcm16(float32: Float32Array): string {
  const int16 = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    int16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  const bytes = new Uint8Array(int16.buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function decodePcm16ToAudioBuffer(
  base64: string,
  ctx: AudioContext
): AudioBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const int16 = new Int16Array(
    bytes.buffer,
    bytes.byteOffset,
    Math.floor(bytes.byteLength / 2)
  );
  const float32 = new Float32Array(int16.length);
  for (let i = 0; i < int16.length; i++) {
    float32[i] = int16[i] / 32768;
  }
  const buffer = ctx.createBuffer(1, float32.length, 24000);
  buffer.getChannelData(0).set(float32);
  return buffer;
}

const STARTER_DOUBTS = [
  'How do I pick between Science, Commerce, and Arts?',
  'My parents want Science, what should I do?',
  'What is a Polytechnic diploma after Class 10?',
  'How do I check if an internship is safe?',
];

export function VoiceCompanionOverlay({
  open,
  liveAvailable,
  modeNotice,
  profile,
  passport,
  onClose,
  onAppendMessages,
  onSwitchToDemoMode,
}: VoiceCompanionOverlayProps) {
  const [phase, setPhase] = useState<VoicePhase>('connecting');
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [studentCaption, setStudentCaption] = useState('');
  const [guideCaption, setGuideCaption] = useState('');
  const [errorText, setErrorText] = useState<string | null>(null);
  const [micLevel, setMicLevel] = useState(0);
  const [typedDoubt, setTypedDoubt] = useState('');
  const [speechSupported, setSpeechSupported] = useState(true);

  // Refs for callbacks & cleanup without stale closures
  const isOpenRef = useRef(open);
  const isMutedRef = useRef(isMuted);
  const liveAvailableRef = useRef(liveAvailable);
  const onAppendMessagesRef = useRef(onAppendMessages);
  const profileRef = useRef(profile);
  const passportRef = useRef(passport);
  const wsRef = useRef<WebSocket | null>(null);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const nextStartTimeRef = useRef(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const isTurnStreamingRef = useRef(false);

  const pendingStudentRef = useRef('');
  const pendingGuideRef = useRef('');

  // Demo mode browser SpeechRecognition & SpeechSynthesis refs
  const speechRecRef = useRef<BrowserSpeechRecognition | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const speechWatchdogRef = useRef<number | null>(null);
  const silenceSubmitTimerRef = useRef<number | null>(null);
  const restartTimerRef = useRef<number | null>(null);
  const isDemoSpeakingRef = useRef(false);
  const demoListeningActiveRef = useRef(false);
  const latestDemoSpokenRef = useRef('');
  const demoTurnSubmittedRef = useRef(false);
  const noSpeechCountRef = useRef(0);
  const recognitionBlockedRef = useRef(false);
  const micPrimedRef = useRef(false);

  useEffect(() => {
    isOpenRef.current = open;
  }, [open]);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    liveAvailableRef.current = liveAvailable;
  }, [liveAvailable]);

  useEffect(() => {
    onAppendMessagesRef.current = onAppendMessages;
  }, [onAppendMessages]);

  useEffect(() => {
    profileRef.current = profile;
  }, [profile]);

  useEffect(() => {
    passportRef.current = passport;
  }, [passport]);

  const stopLivePlayback = useCallback(() => {
    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {
        // ignore already stopped
      }
    });
    activeSourcesRef.current.clear();
    if (outputAudioCtxRef.current) {
      nextStartTimeRef.current = outputAudioCtxRef.current.currentTime;
    }
    isTurnStreamingRef.current = false;
  }, []);

  const flushPendingTranscripts = useCallback(
    (isLiveAI: boolean) => {
      const toAppend: ChatMessage[] = [];
      const studentText = pendingStudentRef.current.trim();
      const guideText = pendingGuideRef.current.trim();

      if (studentText) {
        toAppend.push({
          id: `voice-student-${Date.now()}`,
          sender: 'student',
          text: studentText,
          timestamp: new Date().toISOString(),
        });
        pendingStudentRef.current = '';
      }

      if (guideText) {
        toAppend.push({
          id: `voice-guide-${Date.now() + 1}`,
          sender: 'guide',
          text: guideText,
          timestamp: new Date().toISOString(),
          isLiveAI,
        });
        pendingGuideRef.current = '';
      }

      if (toAppend.length > 0) {
        onAppendMessagesRef.current(toAppend);
      }
    },
    []
  );

  const clearDemoTimers = useCallback(() => {
    if (silenceSubmitTimerRef.current !== null) {
      window.clearTimeout(silenceSubmitTimerRef.current);
      silenceSubmitTimerRef.current = null;
    }
    if (restartTimerRef.current !== null) {
      window.clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }
    if (speechWatchdogRef.current !== null) {
      window.clearTimeout(speechWatchdogRef.current);
      speechWatchdogRef.current = null;
    }
  }, []);

  const cleanupAll = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    clearDemoTimers();
    stopLivePlayback();

    try {
      processorRef.current?.disconnect();
    } catch {
      // ignore
    }
    processorRef.current = null;
    analyserRef.current = null;

    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((track) => track.stop());
      micStreamRef.current = null;
    }

    if (inputAudioCtxRef.current) {
      void inputAudioCtxRef.current.close().catch(() => {});
      inputAudioCtxRef.current = null;
    }

    if (outputAudioCtxRef.current) {
      void outputAudioCtxRef.current.close().catch(() => {});
      outputAudioCtxRef.current = null;
    }

    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // ignore
      }
      wsRef.current = null;
    }

    demoListeningActiveRef.current = false;
    isDemoSpeakingRef.current = false;
    latestDemoSpokenRef.current = '';
    demoTurnSubmittedRef.current = false;
    noSpeechCountRef.current = 0;
    recognitionBlockedRef.current = false;
    utteranceRef.current = null;
    try {
      speechRecRef.current?.stop();
    } catch {
      // ignore
    }
    speechRecRef.current = null;

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    setMicLevel(0);
  }, [clearDemoTimers, stopLivePlayback]);

  // Forward ref to break circular hook dependency between speak and listen
  const handleDemoStudentTurnRef = useRef<(q: string) => void>(() => {});

  // Demo Mode: start continuous SpeechRecognition listening
  const startDemoListening = useCallback(async () => {
    if (!isOpenRef.current || liveAvailableRef.current || isMutedRef.current) {
      return;
    }
    if (isDemoSpeakingRef.current || demoListeningActiveRef.current) return;

    const win = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition;
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setSpeechSupported(false);
      setErrorText(
        'Voice recognition is not supported in this browser. Type or tap a question below and FutureGuide will answer out loud.'
      );
      setPhase('listening');
      return;
    }

    // Ensure browser/iframe microphone permission is granted cleanly before SpeechRecognition
    if (!micPrimedRef.current && navigator.mediaDevices?.getUserMedia) {
      try {
        const probeStream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        probeStream.getTracks().forEach((t) => t.stop());
        micPrimedRef.current = true;
      } catch (err: unknown) {
        const errName = err instanceof Error ? err.name : '';
        recognitionBlockedRef.current = true;
        setSpeechSupported(false);
        setErrorText(
          errName === 'NotFoundError'
            ? 'No microphone was found on this device. You can type or tap a question below.'
            : 'Microphone permission is blocked in this browser. Allow mic access or type/tap a question below.'
        );
        setPhase('listening');
        return;
      }
    }

    if (!isOpenRef.current || isMutedRef.current || isDemoSpeakingRef.current) {
      return;
    }

    setSpeechSupported(true);
    recognitionBlockedRef.current = false;

    if (restartTimerRef.current !== null) {
      window.clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }

    try {
      speechRecRef.current?.stop();
    } catch {
      // ignore
    }

    const recognition = new SpeechRec();
    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    speechRecRef.current = recognition;
    demoListeningActiveRef.current = true;
    latestDemoSpokenRef.current = '';
    demoTurnSubmittedRef.current = false;

    let finalText = '';

    const submitCapturedSpeech = () => {
      if (silenceSubmitTimerRef.current !== null) {
        window.clearTimeout(silenceSubmitTimerRef.current);
        silenceSubmitTimerRef.current = null;
      }
      const spoken = latestDemoSpokenRef.current.trim();
      if (!spoken || demoTurnSubmittedRef.current) return;
      demoTurnSubmittedRef.current = true;
      demoListeningActiveRef.current = false;
      try {
        recognition.stop();
      } catch {
        // ignore
      }
      handleDemoStudentTurnRef.current(spoken);
    };

    recognition.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex ?? 0; i < event.results.length; i++) {
        const result = event.results[i];
        const transcript = result?.[0]?.transcript || '';
        if (result?.isFinal) {
          finalText += `${transcript} `;
        } else {
          interim += transcript;
        }
      }
      const display = (finalText + interim).trim();
      if (display) {
        noSpeechCountRef.current = 0;
        setErrorText(null);
        latestDemoSpokenRef.current = display;
        setStudentCaption(display);

        if (silenceSubmitTimerRef.current !== null) {
          window.clearTimeout(silenceSubmitTimerRef.current);
        }
        // Auto-submit smoothly after 1.35s pause so listening never stalls
        silenceSubmitTimerRef.current = window.setTimeout(() => {
          submitCapturedSpeech();
        }, 1350);
      }
    };

    recognition.onerror = (ev) => {
      demoListeningActiveRef.current = false;
      if (silenceSubmitTimerRef.current !== null) {
        window.clearTimeout(silenceSubmitTimerRef.current);
        silenceSubmitTimerRef.current = null;
      }

      const errCode = ev?.error || '';
      if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
        recognitionBlockedRef.current = true;
        setSpeechSupported(false);
        setErrorText(
          'Microphone permission is blocked in this browser or preview window. Allow mic access or type/tap a question below.'
        );
        return;
      }
      if (errCode === 'audio-capture') {
        recognitionBlockedRef.current = true;
        setSpeechSupported(false);
        setErrorText(
          'No microphone could be accessed on this device. Type or tap a question below to continue.'
        );
        return;
      }
      if (errCode === 'network') {
        recognitionBlockedRef.current = true;
        setSpeechSupported(false);
        setErrorText(
          'Browser speech-to-text could not reach its speech service (network error). Please type or tap a question below—FutureGuide will still speak replies out loud!'
        );
        return;
      }
      if (errCode === 'no-speech') {
        noSpeechCountRef.current += 1;
      }
    };

    recognition.onend = () => {
      demoListeningActiveRef.current = false;
      if (silenceSubmitTimerRef.current !== null) {
        window.clearTimeout(silenceSubmitTimerRef.current);
        silenceSubmitTimerRef.current = null;
      }

      const spoken = latestDemoSpokenRef.current.trim();
      if (
        spoken &&
        !demoTurnSubmittedRef.current &&
        isOpenRef.current &&
        !isDemoSpeakingRef.current
      ) {
        demoTurnSubmittedRef.current = true;
        handleDemoStudentTurnRef.current(spoken);
        return;
      }

      if (recognitionBlockedRef.current) {
        return;
      }

      if (noSpeechCountRef.current >= 3) {
        setErrorText(
          'No voice detected yet. Tap the orb whenever you are ready to speak, or type a doubt below.'
        );
        setPhase('muted');
        return;
      }

      if (
        isOpenRef.current &&
        !isMutedRef.current &&
        !isDemoSpeakingRef.current &&
        !liveAvailableRef.current
      ) {
        restartTimerRef.current = window.setTimeout(() => {
          if (
            isOpenRef.current &&
            !isMutedRef.current &&
            !isDemoSpeakingRef.current &&
            !liveAvailableRef.current &&
            !recognitionBlockedRef.current
          ) {
            void startDemoListening();
          }
        }, 320);
      }
    };

    try {
      setPhase('listening');
      recognition.start();
    } catch {
      demoListeningActiveRef.current = false;
      setErrorText(
        'Could not start microphone listener right now. Tap the orb to try again, or type your doubt below.'
      );
      setPhase('muted');
    }
  }, []);

  const speakDemoUtterance = useCallback(
    (spokenText: string, onDone?: () => void) => {
      if (!('speechSynthesis' in window)) {
        isDemoSpeakingRef.current = false;
        setPhase(isMutedRef.current ? 'muted' : 'listening');
        onDone?.();
        return;
      }

      window.speechSynthesis.cancel();
      if (speechWatchdogRef.current !== null) {
        window.clearTimeout(speechWatchdogRef.current);
        speechWatchdogRef.current = null;
      }

      isDemoSpeakingRef.current = true;
      setPhase('speaking');

      const utterance = new SpeechSynthesisUtterance(spokenText);
      utterance.rate = 0.99;
      utterance.pitch = 1.02;
      utteranceRef.current = utterance;

      let finished = false;
      const finishSpeech = () => {
        if (finished) return;
        finished = true;
        if (speechWatchdogRef.current !== null) {
          window.clearTimeout(speechWatchdogRef.current);
          speechWatchdogRef.current = null;
        }
        utteranceRef.current = null;
        isDemoSpeakingRef.current = false;
        if (!isOpenRef.current) return;
        onDone?.();
        if (!isMutedRef.current && !recognitionBlockedRef.current) {
          noSpeechCountRef.current = 0;
          void startDemoListening();
        } else {
          setPhase(recognitionBlockedRef.current ? 'listening' : 'muted');
        }
      };

      utterance.onend = finishSpeech;
      utterance.onerror = finishSpeech;

      // Watchdog prevents Chrome SpeechSynthesis from ever hanging on 'speaking'
      const estimatedMs = Math.min(24000, Math.max(5000, spokenText.length * 85));
      speechWatchdogRef.current = window.setTimeout(finishSpeech, estimatedMs);

      window.speechSynthesis.speak(utterance);
    },
    [startDemoListening]
  );

  const handleDemoStudentTurn = useCallback(
    (questionText: string) => {
      const trimmed = questionText.trim();
      if (!trimmed || !isOpenRef.current) return;

      clearDemoTimers();
      try {
        speechRecRef.current?.stop();
      } catch {
        // ignore
      }
      demoListeningActiveRef.current = false;
      latestDemoSpokenRef.current = '';

      setStudentCaption(trimmed);
      setPhase('thinking');

      const reply = getSampleScriptedReply(trimmed, profileRef.current);
      setGuideCaption(reply.spokenText);

      onAppendMessagesRef.current([
        {
          id: `voice-demo-student-${Date.now()}`,
          sender: 'student',
          text: trimmed,
          timestamp: new Date().toISOString(),
        },
        {
          id: `voice-demo-guide-${Date.now() + 1}`,
          sender: 'guide',
          text: reply.text,
          followUpSuggestions: reply.followUpSuggestions,
          timestamp: new Date().toISOString(),
          isLiveAI: false,
        },
      ]);

      window.setTimeout(() => {
        if (!isOpenRef.current) return;
        speakDemoUtterance(reply.spokenText);
      }, 180);
    },
    [clearDemoTimers, speakDemoUtterance]
  );

  useEffect(() => {
    handleDemoStudentTurnRef.current = handleDemoStudentTurn;
  }, [handleDemoStudentTurn]);

  // Live Gemini WebSocket voice session
  const startLiveGeminiSession = useCallback(async () => {
    setErrorText(null);
    setPhase('connecting');

    if (!navigator.mediaDevices?.getUserMedia) {
      setErrorText(
        'Microphone streaming is not supported in this browser. Please use a modern Chrome, Edge, or Safari browser.'
      );
      setPhase('error');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      if (!isOpenRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      micStreamRef.current = stream;

      const inputCtx = new AudioContext({ sampleRate: 16000 });
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      inputAudioCtxRef.current = inputCtx;
      outputAudioCtxRef.current = outputCtx;
      nextStartTimeRef.current = outputCtx.currentTime;

      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(
        `${protocol}//${window.location.host}/ws/futureguide-live`
      );
      wsRef.current = ws;

      ws.onopen = () => {
        const currentProfile = profileRef.current;
        const currentPassport = passportRef.current;
        ws.send(
          JSON.stringify({
            type: 'init',
            profile: {
              name: currentProfile.name,
              educationLevel: currentProfile.educationLevel,
              subjects: currentProfile.subjects,
              exploreAllSubjects: currentProfile.exploreAllSubjects,
              hobbies: currentProfile.hobbies,
              exploredAreas: currentPassport.exploredAreaIds,
              completedMissions: currentPassport.completedMissions.map(
                (m) => m.missionId
              ),
            },
          })
        );
      };

      ws.onmessage = (event) => {
        let msg: {
          type?: string;
          data?: string;
          text?: string;
          message?: string;
        };
        try {
          msg = JSON.parse(String(event.data)) as {
            type?: string;
            data?: string;
            text?: string;
            message?: string;
          };
        } catch {
          return;
        }

        if (msg.type === 'ready') {
          if (inputCtx.state === 'suspended') void inputCtx.resume();
          if (outputCtx.state === 'suspended') void outputCtx.resume();

          // Connect mic capture -> ScriptProcessor -> WebSocket
          if (!processorRef.current && micStreamRef.current) {
            const source = inputCtx.createMediaStreamSource(
              micStreamRef.current
            );
            const analyser = inputCtx.createAnalyser();
            analyser.fftSize = 256;
            analyserRef.current = analyser;

            const processor = inputCtx.createScriptProcessor(4096, 1, 1);
            processorRef.current = processor;

            source.connect(analyser);
            analyser.connect(processor);
            processor.connect(inputCtx.destination);

            processor.onaudioprocess = (e) => {
              if (
                isMutedRef.current ||
                !wsRef.current ||
                wsRef.current.readyState !== WebSocket.OPEN
              ) {
                return;
              }
              const channelData = e.inputBuffer.getChannelData(0);
              const base64 = float32ToBase64Pcm16(channelData);
              wsRef.current.send(
                JSON.stringify({
                  type: 'audio',
                  data: base64,
                })
              );
            };

            const dataArray = new Uint8Array(analyser.frequencyBinCount);
            const tickLevel = () => {
              if (!analyserRef.current || !isOpenRef.current) return;
              analyserRef.current.getByteFrequencyData(dataArray);
              let sum = 0;
              for (let i = 0; i < dataArray.length; i++) {
                sum += dataArray[i];
              }
              const avg = sum / dataArray.length;
              setMicLevel(isMutedRef.current ? 0 : Math.min(1, avg / 70));
              rafRef.current = requestAnimationFrame(tickLevel);
            };
            rafRef.current = requestAnimationFrame(tickLevel);
          }

          setPhase(isMutedRef.current ? 'muted' : 'listening');
          return;
        }

        if (msg.type === 'inputTranscript' && msg.text) {
          pendingStudentRef.current += msg.text;
          setStudentCaption(pendingStudentRef.current);
          return;
        }

        if (msg.type === 'outputTranscript' && msg.text) {
          if (pendingStudentRef.current.trim()) {
            const studentTurn = pendingStudentRef.current.trim();
            pendingStudentRef.current = '';
            onAppendMessagesRef.current([
              {
                id: `voice-student-${Date.now()}`,
                sender: 'student',
                text: studentTurn,
                timestamp: new Date().toISOString(),
              },
            ]);
          }
          pendingGuideRef.current += msg.text;
          setGuideCaption(pendingGuideRef.current);
          return;
        }

        if (msg.type === 'audio' && msg.data) {
          const outCtx = outputAudioCtxRef.current;
          if (!outCtx) return;
          if (outCtx.state === 'suspended') void outCtx.resume();

          isTurnStreamingRef.current = true;
          setPhase('speaking');

          const audioBuffer = decodePcm16ToAudioBuffer(msg.data, outCtx);
          const startAt = Math.max(
            outCtx.currentTime + 0.02,
            nextStartTimeRef.current
          );
          const bufferSource = outCtx.createBufferSource();
          bufferSource.buffer = audioBuffer;
          bufferSource.connect(outCtx.destination);
          activeSourcesRef.current.add(bufferSource);

          bufferSource.onended = () => {
            activeSourcesRef.current.delete(bufferSource);
            if (
              activeSourcesRef.current.size === 0 &&
              !isTurnStreamingRef.current
            ) {
              setPhase(isMutedRef.current ? 'muted' : 'listening');
            }
          };

          bufferSource.start(startAt);
          nextStartTimeRef.current = startAt + audioBuffer.duration;
          return;
        }

        if (msg.type === 'interrupted') {
          stopLivePlayback();
          flushPendingTranscripts(true);
          setPhase(isMutedRef.current ? 'muted' : 'listening');
          return;
        }

        if (msg.type === 'turnComplete') {
          isTurnStreamingRef.current = false;
          flushPendingTranscripts(true);
          if (activeSourcesRef.current.size === 0) {
            setPhase(isMutedRef.current ? 'muted' : 'listening');
          }
          return;
        }

        if (msg.type === 'error') {
          setErrorText(
            msg.message || 'Live Gemini Voice could not connect right now.'
          );
          setPhase('error');
          return;
        }

        if (msg.type === 'closed') {
          setErrorText(
            'Live voice connection ended. Tap "Continue in Voice Demo Mode" to keep talking.'
          );
          setPhase('error');
        }
      };

      ws.onerror = () => {
        if (!isOpenRef.current) return;
        setErrorText(
          'Could not connect the live voice stream. You can switch to Voice Demo Mode to keep talking.'
        );
        setPhase('error');
      };
    } catch {
      setErrorText(
        'Microphone access is needed for live voice chat. Please allow mic permission or type below.'
      );
      setPhase('error');
    }
  }, [
    flushPendingTranscripts,
    stopLivePlayback,
  ]);

  // Lifecycle when overlay opens/closes or mode switches
  useEffect(() => {
    if (!open) {
      cleanupAll();
      return;
    }

    setErrorText(null);
    setStudentCaption('');
    setGuideCaption('');
    pendingStudentRef.current = '';
    pendingGuideRef.current = '';
    setIsMuted(false);
    isMutedRef.current = false;

    if (liveAvailable) {
      void startLiveGeminiSession();
    } else {
      const studentName = profileRef.current.name.trim() || 'Explorer';
      const welcomeLine = `Hi ${studentName}! I am FutureGuide in Voice Demo mode. Ask me any doubt about Class 11 streams, Polytechnic, colleges, or internships—I am listening.`;
      setGuideCaption(welcomeLine);
      speakDemoUtterance(welcomeLine);
    }

    return () => {
      cleanupAll();
    };
  }, [open, liveAvailable, cleanupAll, speakDemoUtterance, startLiveGeminiSession]);

  if (!open) return null;

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    isMutedRef.current = nextMuted;

    if (liveAvailable) {
      setPhase(nextMuted ? 'muted' : 'listening');
    } else if (nextMuted) {
      clearDemoTimers();
      try {
        speechRecRef.current?.stop();
      } catch {
        // ignore
      }
      demoListeningActiveRef.current = false;
      if (!isDemoSpeakingRef.current) {
        setPhase('muted');
      }
    } else {
      noSpeechCountRef.current = 0;
      recognitionBlockedRef.current = false;
      setErrorText(null);
      if (!isDemoSpeakingRef.current) {
        void startDemoListening();
      }
    }
  };

  const handleInterruptOrSpeak = () => {
    setErrorText(null);
    if (liveAvailable) {
      stopLivePlayback();
      setIsMuted(false);
      isMutedRef.current = false;
      setPhase('listening');
      return;
    }

    // If student already spoke words and taps the orb while listening, send immediately!
    const captured = latestDemoSpokenRef.current.trim();
    if (phase === 'listening' && captured && !demoTurnSubmittedRef.current) {
      demoTurnSubmittedRef.current = true;
      handleDemoStudentTurn(captured);
      return;
    }

    clearDemoTimers();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    isDemoSpeakingRef.current = false;
    noSpeechCountRef.current = 0;
    recognitionBlockedRef.current = false;
    setIsMuted(false);
    isMutedRef.current = false;
    void startDemoListening();
  };

  const handleSendTypedOrPrompt = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setTypedDoubt('');

    if (liveAvailable) {
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        stopLivePlayback();
        setStudentCaption(clean);
        setPhase('thinking');
        wsRef.current.send(JSON.stringify({ type: 'text', text: clean }));
        onAppendMessages([
          {
            id: `voice-typed-${Date.now()}`,
            sender: 'student',
            text: clean,
            timestamp: new Date().toISOString(),
          },
        ]);
      }
    } else {
      clearDemoTimers();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      utteranceRef.current = null;
      isDemoSpeakingRef.current = false;
      handleDemoStudentTurn(clean);
    }
  };

  const handleEndCall = () => {
    if (liveAvailable) {
      flushPendingTranscripts(true);
    }
    cleanupAll();
    onClose();
  };

  const orbScale =
    phase === 'speaking'
      ? 1.12
      : phase === 'listening'
        ? 1 + micLevel * 0.22
        : 0.96;

  const phaseHeadline =
    phase === 'connecting'
      ? 'Connecting voice...'
      : phase === 'listening'
        ? liveAvailable || speechSupported
          ? 'Listening — ask your doubt naturally'
          : 'Ready — type or tap a doubt below'
        : phase === 'thinking'
          ? 'Thinking calmly...'
          : phase === 'speaking'
            ? 'FutureGuide is speaking — tap orb to interrupt'
            : phase === 'muted'
              ? 'Microphone muted'
              : 'Voice connection paused';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="FutureGuide Voice Conversation"
      className="fixed inset-0 z-50 bg-slate-950 text-white flex flex-col justify-between overflow-y-auto"
    >
      {/* Subtle Top Header */}
      <header className="px-4 sm:px-8 pt-5 pb-3 flex items-center justify-between gap-4 border-b border-white/10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center shrink-0">
            <Waves className="w-5 h-5 text-sky-300" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-white truncate">
              FutureGuide Voice
            </h2>
            <p className="text-xs text-slate-300 truncate">
              {liveAvailable
                ? 'Live Gemini Voice · Real-time two-way conversation'
                : 'Voice Demo Mode (Browser Speech) · Scripted Q&A'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowCaptions((prev) => !prev)}
          className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer shrink-0 min-h-[44px] ${
            showCaptions
              ? 'bg-white/15 border-white/25 text-white'
              : 'bg-transparent border-white/15 text-slate-300 hover:bg-white/10'
          }`}
        >
          <Captions className="w-4 h-4" />
          <span>{showCaptions ? 'Captions: On' : 'Captions: Off'}</span>
        </button>
      </header>

      {!liveAvailable && (
        <div className="mx-auto max-w-2xl w-full px-4 pt-4">
          <div className="rounded-2xl bg-sky-950/70 border border-sky-400/30 px-4 py-3 text-xs text-sky-100 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
            <span>
              {modeNotice ||
                'Voice Demo Mode is active using your browser’s speech engine. Live Gemini Voice activates automatically once a billing-enabled GEMINI_API_KEY is added in Settings > Secrets.'}
            </span>
          </div>
        </div>
      )}

      {/* Center Animated Voice Orb & Live Captions */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-6 max-w-2xl mx-auto w-full">
        <button
          type="button"
          onClick={handleInterruptOrSpeak}
          aria-label={
            phase === 'speaking'
              ? 'Interrupt FutureGuide and speak'
              : 'Start listening'
          }
          className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full flex items-center justify-center cursor-pointer focus:outline-2 focus:outline-offset-4 focus:outline-sky-400"
        >
          {/* Outer atmospheric glow ring */}
          <span
            aria-hidden="true"
            style={{ transform: `scale(${orbScale + 0.14})` }}
            className={`absolute inset-0 rounded-full transition-transform duration-200 ${
              phase === 'speaking'
                ? 'bg-sky-400/25 blur-xl animate-pulse'
                : phase === 'listening'
                  ? 'bg-indigo-400/20 blur-xl'
                  : phase === 'thinking'
                    ? 'bg-amber-400/20 blur-xl animate-pulse'
                    : 'bg-slate-600/15 blur-lg'
            }`}
          />

          {/* Middle reactive ring */}
          <span
            aria-hidden="true"
            style={{ transform: `scale(${orbScale + 0.04})` }}
            className={`absolute inset-3 rounded-full border transition-transform duration-150 ${
              phase === 'speaking'
                ? 'border-sky-300/60 bg-sky-500/15'
                : phase === 'listening'
                  ? 'border-indigo-300/50 bg-indigo-500/15'
                  : phase === 'thinking'
                    ? 'border-amber-300/50 bg-amber-500/15'
                    : 'border-slate-500/40 bg-slate-800/40'
            }`}
          />

          {/* Core conversational orb */}
          <span
            style={{ transform: `scale(${orbScale})` }}
            className={`relative w-32 h-32 sm:w-36 sm:h-36 rounded-full flex flex-col items-center justify-center shadow-2xl transition-transform duration-150 ${
              phase === 'speaking'
                ? 'bg-gradient-to-br from-sky-400 via-cyan-400 to-indigo-500 text-slate-950'
                : phase === 'listening'
                  ? 'bg-gradient-to-br from-indigo-500 via-sky-500 to-teal-400 text-white'
                  : phase === 'thinking'
                    ? 'bg-gradient-to-br from-amber-400 via-orange-400 to-rose-400 text-slate-950'
                    : 'bg-slate-800 text-slate-300 border border-slate-600'
            }`}
          >
            {phase === 'speaking' ? (
              <Volume2 className="w-10 h-10" />
            ) : phase === 'muted' || phase === 'error' ? (
              <MicOff className="w-10 h-10" />
            ) : phase === 'thinking' ? (
              <Sparkles className="w-10 h-10 animate-spin" />
            ) : (
              <Mic className="w-10 h-10" />
            )}
          </span>
        </button>

        <p className="mt-6 text-sm sm:text-base font-semibold text-sky-100 text-center">
          {phaseHeadline}
        </p>

        {!liveAvailable &&
          phase === 'listening' &&
          studentCaption.trim() && (
            <button
              type="button"
              onClick={handleInterruptOrSpeak}
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 bg-emerald-300 hover:bg-emerald-200 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <Send className="w-4 h-4" />
              <span>Send Question Now</span>
            </button>
          )}

        {errorText && (
          <div className="mt-4 w-full rounded-2xl bg-rose-950/70 border border-rose-400/40 p-4 text-xs sm:text-sm text-rose-100 space-y-3">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
              <span>{errorText}</span>
            </div>
            {liveAvailable && (
              <button
                type="button"
                onClick={onSwitchToDemoMode}
                className="px-4 py-2 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-xl cursor-pointer min-h-[40px]"
              >
                Continue in Voice Demo Mode
              </button>
            )}
          </div>
        )}

        {showCaptions && (studentCaption || guideCaption) && (
          <div className="mt-5 w-full space-y-2.5 max-h-48 overflow-y-auto px-1">
            {studentCaption && (
              <div className="ml-auto max-w-[85%] rounded-2xl bg-indigo-600/80 border border-indigo-400/30 px-4 py-2.5 text-xs sm:text-sm text-white">
                <span className="block text-[11px] font-semibold text-indigo-200 mb-0.5">
                  You
                </span>
                {studentCaption}
              </div>
            )}
            {guideCaption && (
              <div className="mr-auto max-w-[90%] rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-xs sm:text-sm text-slate-100 leading-relaxed">
                <span className="block text-[11px] font-semibold text-sky-300 mb-0.5">
                  FutureGuide
                </span>
                {guideCaption}
              </div>
            )}
          </div>
        )}

        {/* Quick tap doubts + fallback text input for quiet rooms or unsupported browsers */}
        <div className="mt-5 w-full space-y-3">
          <div className="flex flex-wrap justify-center gap-2">
            {STARTER_DOUBTS.map((doubt) => (
              <button
                key={doubt}
                type="button"
                onClick={() => handleSendTypedOrPrompt(doubt)}
                className="px-3 py-1.5 text-xs font-medium text-sky-100 bg-white/10 hover:bg-white/20 border border-white/15 rounded-xl transition-colors cursor-pointer"
              >
                {doubt}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendTypedOrPrompt(typedDoubt);
            }}
            className="flex items-center gap-2 pt-1"
          >
            <label htmlFor="voice-fallback-input" className="sr-only">
              Or type a doubt during voice chat
            </label>
            <input
              id="voice-fallback-input"
              type="text"
              value={typedDoubt}
              onChange={(e) => setTypedDoubt(e.target.value)}
              placeholder="In a quiet room? Type a doubt and FutureGuide will answer aloud..."
              className="flex-1 px-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-400 bg-white/10 border border-white/20 rounded-xl focus:border-sky-400 focus:outline-none min-h-[44px]"
            />
            <button
              type="submit"
              disabled={!typedDoubt.trim()}
              aria-label="Send doubt"
              className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 disabled:bg-slate-700 disabled:text-slate-400 rounded-xl transition-colors cursor-pointer min-h-[44px] inline-flex items-center gap-1.5 shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>Ask</span>
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Call Controls */}
      <footer className="px-4 sm:px-8 py-5 border-t border-white/10 bg-slate-900/70">
        <div className="max-w-md mx-auto flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={isMuted ? 'Unmute microphone' : 'Mute microphone'}
            className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-2xl transition-colors cursor-pointer min-h-[48px] ${
              isMuted
                ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            {isMuted ? (
              <>
                <MicOff className="w-5 h-5" />
                <span>Unmute</span>
              </>
            ) : (
              <>
                <Mic className="w-5 h-5" />
                <span>Mute</span>
              </>
            )}
          </button>

          {phase === 'speaking' && (
            <button
              type="button"
              onClick={handleInterruptOrSpeak}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-950 bg-sky-300 hover:bg-sky-200 rounded-2xl transition-colors cursor-pointer min-h-[48px]"
            >
              <Waves className="w-5 h-5" />
              <span>Interrupt</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleEndCall}
            aria-label="End voice chat"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-2xl transition-colors cursor-pointer min-h-[48px]"
          >
            <PhoneOff className="w-5 h-5" />
            <span>End Voice</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
