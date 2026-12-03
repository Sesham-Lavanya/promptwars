import {
  AlertCircle,
  Info,
  Loader2,
  Mic,
  Send,
  Sparkles,
  Square,
  Users,
  Volume2,
  VolumeX,
  Waves,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { futureGuideService } from '../services/futureGuideService';
import { getSampleScriptedReply } from '../services/sampleScriptedGuide';
import {
  CareerPassportState,
  ChatMessage,
  UserProfile,
} from '../types/futurequest';
import { VoiceCompanionOverlay } from './VoiceCompanionOverlay';

interface FutureGuideScreenProps {
  profile: UserProfile;
  passport: CareerPassportState;
  chatHistory: ChatMessage[];
  pendingPrompt: string | null;
  openVoiceOnMount?: boolean;
  onConsumeOpenVoice?: () => void;
  onClearPendingPrompt: () => void;
  onAppendMessages: (messages: ChatMessage[]) => void;
}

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
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function FutureGuideScreen({
  profile,
  passport,
  chatHistory,
  pendingPrompt,
  openVoiceOnMount,
  onConsumeOpenVoice,
  onClearPendingPrompt,
  onAppendMessages,
}: FutureGuideScreenProps) {
  const [input, setInput] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sampleMode, setSampleMode] = useState(false);
  const [modeNotice, setModeNotice] = useState<string | null>(null);
  const [checkingStatus, setCheckingStatus] = useState(true);
  const [voiceCompanionOpen, setVoiceCompanionOpen] = useState(false);

  // Voice states
  const [voiceAutoSpeak, setVoiceAutoSpeak] = useState(true);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [loadingAudioId, setLoadingAudioId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const speechRecRef = useRef<BrowserSpeechRecognition | null>(null);

  useEffect(() => {
    let active = true;
    const checkStatus = async () => {
      try {
        const resp = await fetch('/api/futureguide/status');
        if (resp.ok) {
          const data = (await resp.json()) as {
            liveAvailable?: boolean;
            notice?: string;
          };
          if (active && data.liveAvailable === false) {
            setSampleMode(true);
            setModeNotice(
              data.notice ||
                'Sample Scripted Guide is active while live Gemini AI is disconnected.'
            );
          }
        }
      } catch {
        // Keep current mode
      } finally {
        if (active) setCheckingStatus(false);
      }
    };
    void checkStatus();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, isReplying, isTranscribing]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== 'inactive'
      ) {
        mediaRecorderRef.current.stop();
      }
      speechRecRef.current?.stop();
    };
  }, []);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingMessageId(null);
    setLoadingAudioId(null);
  };

  const playWithBrowserSpeech = (messageId: string, text: string) => {
    if (!('speechSynthesis' in window)) {
      setErrorMsg('Voice playback is not supported in this browser.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.98;
    utterance.onend = () => setSpeakingMessageId(null);
    utterance.onerror = () => setSpeakingMessageId(null);
    setSpeakingMessageId(messageId);
    window.speechSynthesis.speak(utterance);
  };

  const playMessageAudio = async (messageId: string, text: string) => {
    if (speakingMessageId === messageId) {
      stopAudio();
      return;
    }

    stopAudio();

    if (sampleMode) {
      playWithBrowserSpeech(messageId, text);
      return;
    }

    setLoadingAudioId(messageId);
    setErrorMsg(null);

    try {
      const { audioBase64, mimeType } = await futureGuideService.speakText(text);
      const audio = new Audio(`data:${mimeType};base64,${audioBase64}`);
      audioRef.current = audio;
      setLoadingAudioId(null);
      setSpeakingMessageId(messageId);

      audio.onended = () => {
        setSpeakingMessageId(null);
        audioRef.current = null;
      };
      audio.onerror = () => {
        setSpeakingMessageId(null);
        audioRef.current = null;
        setErrorMsg('Audio playback could not start in this browser.');
      };

      await audio.play();
    } catch (err: unknown) {
      setLoadingAudioId(null);
      setSpeakingMessageId(null);
      const msg =
        err instanceof Error ? err.message : 'Unable to play AI voice.';
      setErrorMsg(msg);
    }
  };

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isReplying) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `student-${Date.now()}`,
      sender: 'student',
      text: trimmed,
      timestamp: new Date().toISOString(),
    };

    setInput('');
    onAppendMessages([userMsg]);

    if (sampleMode) {
      const sample = getSampleScriptedReply(trimmed, profile);
      const guideId = `guide-${Date.now() + 1}`;
      const guideMsg: ChatMessage = {
        id: guideId,
        sender: 'guide',
        text: sample.text,
        followUpSuggestions: sample.followUpSuggestions,
        timestamp: new Date().toISOString(),
        isLiveAI: false,
      };
      onAppendMessages([guideMsg]);
      if (voiceAutoSpeak) {
        playWithBrowserSpeech(guideId, sample.text);
      }
      return;
    }

    setIsReplying(true);
    try {
      const reply = await futureGuideService.generateReply(
        trimmed,
        [...chatHistory, userMsg],
        profile,
        passport
      );
      const guideId = `guide-${Date.now() + 1}`;
      const guideMsg: ChatMessage = {
        id: guideId,
        sender: 'guide',
        text: reply.text,
        followUpSuggestions: reply.followUpSuggestions,
        timestamp: new Date().toISOString(),
        isLiveAI: reply.isLiveAI,
      };
      onAppendMessages([guideMsg]);

      if (voiceAutoSpeak) {
        void playMessageAudio(guideId, reply.text);
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Could not reach FutureGuide AI right now.';
      setErrorMsg(message);
    } finally {
      setIsReplying(false);
    }
  };

  const toggleRecording = async () => {
    if (isRecording) {
      if (sampleMode) {
        speechRecRef.current?.stop();
      } else {
        mediaRecorderRef.current?.stop();
      }
      setIsRecording(false);
      return;
    }

    setErrorMsg(null);
    stopAudio();

    if (sampleMode) {
      const win = window as unknown as {
        SpeechRecognition?: new () => BrowserSpeechRecognition;
        webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
      };
      const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
      if (!SpeechRec) {
        setErrorMsg(
          'Browser voice dictation is not supported here. Please type your question below.'
        );
        return;
      }

      if (navigator.mediaDevices?.getUserMedia) {
        try {
          const probe = await navigator.mediaDevices.getUserMedia({ audio: true });
          probe.getTracks().forEach((t) => t.stop());
        } catch {
          setErrorMsg(
            'Microphone access was blocked or no mic was found. Please allow mic permission or type your question below.'
          );
          return;
        }
      }

      const recognition = new SpeechRec();
      recognition.lang = 'en-IN';
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      speechRecRef.current = recognition;

      let finalText = '';
      let latestSpoken = '';
      let submitted = false;
      let silenceTimer: number | null = null;

      const submitSpoken = () => {
        if (silenceTimer !== null) {
          window.clearTimeout(silenceTimer);
          silenceTimer = null;
        }
        const clean = latestSpoken.trim();
        if (!clean || submitted) return;
        submitted = true;
        setIsRecording(false);
        try {
          recognition.stop();
        } catch {
          // ignore
        }
        void sendQuestion(clean);
      };

      recognition.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex ?? 0; i < event.results.length; i++) {
          const res = event.results[i];
          const text = res?.[0]?.transcript || '';
          if (res?.isFinal) {
            finalText += `${text} `;
          } else {
            interim += text;
          }
        }
        const display = (finalText + interim).trim();
        if (display) {
          latestSpoken = display;
          setInput(display);
          if (silenceTimer !== null) {
            window.clearTimeout(silenceTimer);
          }
          silenceTimer = window.setTimeout(submitSpoken, 1400);
        }
      };

      recognition.onerror = (ev) => {
        if (silenceTimer !== null) {
          window.clearTimeout(silenceTimer);
          silenceTimer = null;
        }
        setIsRecording(false);
        const code = ev?.error || '';
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          setErrorMsg(
            'Microphone permission was denied. Allow mic access in your browser bar or type below.'
          );
        } else if (code === 'network') {
          setErrorMsg(
            'Browser speech recognition hit a network error. Please type your question below.'
          );
        } else if (code === 'audio-capture') {
          setErrorMsg(
            'No microphone was detected on this device. Please type your question below.'
          );
        } else if (code === 'no-speech') {
          setErrorMsg(
            'No voice was heard. Tap Speak and speak closer to your mic, or type below.'
          );
        } else {
          setErrorMsg(
            'Could not hear voice clearly. Please check mic permission or type below.'
          );
        }
      };

      recognition.onend = () => {
        if (silenceTimer !== null) {
          window.clearTimeout(silenceTimer);
          silenceTimer = null;
        }
        setIsRecording(false);
        if (latestSpoken.trim() && !submitted) {
          submitted = true;
          void sendQuestion(latestSpoken.trim());
        }
      };

      setIsRecording(true);
      recognition.start();
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setErrorMsg(
        'Voice recording is not supported in this browser. Please type your question below.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      audioChunksRef.current = [];
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(audioChunksRef.current, {
          type: recorder.mimeType || 'audio/webm',
        });
        if (blob.size < 100) return;

        setIsTranscribing(true);
        try {
          const base64 = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
              const res = String(reader.result || '');
              const commaIndex = res.indexOf(',');
              resolve(commaIndex >= 0 ? res.slice(commaIndex + 1) : res);
            };
            reader.onerror = () => reject(new Error('Could not read recording.'));
            reader.readAsDataURL(blob);
          });

          const spokenText = await futureGuideService.transcribeAudio(
            base64,
            blob.type || 'audio/webm'
          );
          if (spokenText) {
            setIsTranscribing(false);
            await sendQuestion(spokenText);
          } else {
            setErrorMsg(
              'I could not catch any words in that recording. Please try speaking closer to the mic or type below.'
            );
          }
        } catch (err: unknown) {
          setErrorMsg(
            err instanceof Error
              ? err.message
              : 'Could not transcribe voice recording.'
          );
        } finally {
          setIsTranscribing(false);
        }
      };

      recorder.start();
      setIsRecording(true);
    } catch {
      setErrorMsg(
        'Microphone permission was denied. Please allow mic access or type your question below.'
      );
    }
  };

  useEffect(() => {
    if (pendingPrompt && !checkingStatus) {
      const q = pendingPrompt;
      onClearPendingPrompt();
      void sendQuestion(q);
    }
  }, [pendingPrompt, checkingStatus]);

  useEffect(() => {
    if (openVoiceOnMount && !checkingStatus) {
      stopAudio();
      setVoiceCompanionOpen(true);
      onConsumeOpenVoice?.();
    }
  }, [openVoiceOnMount, checkingStatus, onConsumeOpenVoice]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const latestGuideMsg = [...chatHistory]
    .reverse()
    .find((m) => m.sender === 'guide' && m.followUpSuggestions?.length);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="rounded-3xl bg-gradient-to-r from-indigo-700 via-sky-700 to-teal-700 p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-100">
            <Sparkles className="w-4 h-4" />
            <span>
              {sampleMode
                ? 'Sample Scripted Demo Mode · Speaks & Listens'
                : 'Powered by Gemini AI · Speaks & Listens'}
            </span>
          </div>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold">
            FutureGuide Assistant
          </h1>
          <p className="mt-2 text-sm sm:text-base text-sky-50 max-w-2xl">
            Type or tap Speak to ask questions! FutureGuide explains streams, college life, and internships in simple English—and reads replies out loud.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              stopAudio();
              setVoiceCompanionOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-slate-950 bg-amber-300 hover:bg-amber-200 rounded-xl transition-colors cursor-pointer min-h-[44px] shadow-xs"
          >
            <Waves className="w-4 h-4" />
            <span>Start Voice Chat</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (voiceAutoSpeak) stopAudio();
              setVoiceAutoSpeak((prev) => !prev);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors cursor-pointer min-h-[44px] ${
              voiceAutoSpeak
                ? 'bg-white text-slate-900 hover:bg-sky-50'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            {voiceAutoSpeak ? (
              <>
                <Volume2 className="w-4 h-4" />
                <span>Auto-Read: On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4" />
                <span>Auto-Read: Off</span>
              </>
            )}
          </button>

          {sampleMode && (
            <button
              type="button"
              onClick={() => {
                setSampleMode(false);
                setErrorMsg(null);
              }}
              className="px-4 py-2.5 text-xs font-semibold text-white bg-white/15 hover:bg-white/25 rounded-xl cursor-pointer min-h-[44px]"
            >
              Try Live Gemini AI
            </button>
          )}
        </div>
      </div>

      {sampleMode && modeNotice && (
        <div className="mt-4 bg-sky-50 border border-sky-200 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-sky-950">
          <Info className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
          <span>{modeNotice}</span>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col shadow-xs">
          <div
            ref={scrollRef}
            className="p-4 sm:p-6 space-y-4 max-h-[500px] overflow-y-auto"
          >
            {chatHistory.map((msg) => {
              const isPlaying = speakingMessageId === msg.id;
              const isLoadingAudio = loadingAudioId === msg.id;
              return (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === 'student' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      msg.sender === 'student'
                        ? 'bg-indigo-700 text-white'
                        : 'bg-slate-100 border border-slate-200 text-slate-800'
                    }`}
                  >
                    {msg.sender === 'guide' && (
                      <div className="flex items-center justify-between gap-4 mb-1.5">
                        <p className="text-xs font-bold text-indigo-700">
                          {msg.isLiveAI === false
                            ? 'FutureGuide (Sample Scripted Reply)'
                            : 'FutureGuide AI'}
                        </p>
                        <button
                          type="button"
                          onClick={() => void playMessageAudio(msg.id, msg.text)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-indigo-700 cursor-pointer py-0.5"
                        >
                          {isLoadingAudio ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              <span>Loading voice...</span>
                            </>
                          ) : isPlaying ? (
                            <>
                              <Square className="w-3.5 h-3.5 fill-current text-rose-600" />
                              <span className="text-rose-700">Stop</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>Listen</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                    <p>{msg.text}</p>
                  </div>
                </div>
              );
            })}

            {(isReplying || isTranscribing) && (
              <div className="flex justify-start">
                <div className="bg-slate-100 border border-slate-200 rounded-2xl px-4 py-3 text-sm text-slate-600 inline-flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-indigo-700" />
                  <span>
                    {isTranscribing
                      ? 'Listening to your voice question...'
                      : 'Thinking calmly about your question...'}
                  </span>
                </div>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="mx-4 sm:mx-6 mb-3 p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs sm:text-sm text-rose-950 space-y-2.5">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-700" />
                <span>{errorMsg}</span>
              </div>
              {!sampleMode && (
                <div className="flex flex-wrap items-center gap-2 pl-6">
                  <button
                    type="button"
                    onClick={() => {
                      setSampleMode(true);
                      setErrorMsg(null);
                    }}
                    className="px-3.5 py-2 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg cursor-pointer"
                  >
                    Switch to Sample Scripted Guide
                  </button>
                </div>
              )}
            </div>
          )}

          {latestGuideMsg?.followUpSuggestions && !isReplying && (
            <div className="px-4 sm:px-6 py-3 bg-slate-50 border-t border-slate-200">
              <p className="text-xs font-semibold text-slate-600 mb-2">
                Tap a follow-up question:
              </p>
              <div className="flex flex-wrap gap-2">
                {latestGuideMsg.followUpSuggestions.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendQuestion(prompt)}
                    className="text-left px-3 py-2 text-xs font-medium text-indigo-800 bg-white hover:bg-indigo-50 border border-slate-300 rounded-xl transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="p-4 border-t border-slate-200 bg-white flex flex-wrap sm:flex-nowrap gap-2.5"
          >
            <button
              type="button"
              onClick={() => void toggleRecording()}
              disabled={isReplying || isTranscribing}
              aria-label={
                isRecording
                  ? 'Stop recording voice question'
                  : 'Speak your question'
              }
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-sm font-semibold rounded-xl transition-colors cursor-pointer shrink-0 min-h-[44px] ${
                isRecording
                  ? 'bg-rose-600 hover:bg-rose-700 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
              }`}
            >
              {isRecording ? (
                <>
                  <Square className="w-4 h-4 fill-current" />
                  <span>Stop</span>
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" />
                  <span>Speak</span>
                </>
              )}
            </button>

            <label htmlFor="guide-input" className="sr-only">
              Ask FutureGuide a question
            </label>
            <input
              id="guide-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isRecording
                  ? 'Listening... speak your question'
                  : 'Type or tap Speak to talk with FutureGuide...'
              }
              className="flex-1 min-w-[180px] px-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl focus:border-indigo-700 focus:outline-2 focus:outline-indigo-700"
            />
            <button
              type="submit"
              disabled={!input.trim() || isReplying || isRecording}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 disabled:bg-slate-300 rounded-xl transition-colors cursor-pointer shrink-0 min-h-[44px]"
            >
              <Send className="w-4 h-4" />
              <span>Ask</span>
            </button>
          </form>
        </section>

        <aside className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 text-white rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-sky-300 font-bold text-sm">
              <Waves className="w-4 h-4 shrink-0" />
              <span>Hands-Free Voice Call</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Prefer talking out loud like a phone call? Open Voice Mode to speak your doubts naturally, interrupt anytime, and hear calm explanations back.
            </p>
            <button
              type="button"
              onClick={() => {
                stopAudio();
                setVoiceCompanionOpen(true);
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-slate-950 bg-sky-300 hover:bg-sky-200 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <Mic className="w-4 h-4" />
              <span>Open Voice Companion</span>
            </button>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-amber-950 font-bold text-sm">
              <Users className="w-4 h-4 shrink-0" />
              <span>Talk with people who know you</span>
            </div>
            <p className="mt-2 text-xs sm:text-sm text-amber-900 leading-relaxed">
              Before choosing Class 11 subjects or joining a course, discuss what you discovered here with a parent, teacher, or school counsellor. They can confirm real local school rules.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <p className="text-sm font-bold text-slate-900">
              Try asking FutureGuide:
            </p>
            <div className="mt-3 space-y-2">
              {[
                'What if I like both Maths and Drawing?',
                'How do I check if an internship is safe?',
                'What do seniors wish they knew in Class 11?',
              ].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => void sendQuestion(sample)}
                  className="w-full text-left px-3.5 py-2.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-900 border border-slate-200 rounded-xl transition-colors cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <VoiceCompanionOverlay
        open={voiceCompanionOpen}
        liveAvailable={!sampleMode}
        modeNotice={modeNotice}
        profile={profile}
        passport={passport}
        onClose={() => setVoiceCompanionOpen(false)}
        onAppendMessages={onAppendMessages}
        onSwitchToDemoMode={() => {
          setSampleMode(true);
          setModeNotice(
            'Voice Demo Mode is active using your browser speech engine. Live Gemini Voice activates once a billing-enabled GEMINI_API_KEY is added in Settings > Secrets.'
          );
        }}
      />
    </main>
  );
}
