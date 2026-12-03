import { ArrowLeft, ArrowRight, CheckCircle2, Flame, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { MISSIONS_OVERVIEW, MYTH_BUSTER_QUESTIONS } from '../../data/missionsData';
import { MissionId } from '../../types/futurequest';

interface MythBusterGameProps {
  onBackToHub: () => void;
  onTryAnotherMission: (nextMissionId: MissionId) => void;
  onCompleteMission: (
    missionId: MissionId,
    summary: string,
    skills: string[]
  ) => void;
}

export function MythBusterGame({
  onBackToHub,
  onTryAnotherMission,
  onCompleteMission,
}: MythBusterGameProps) {
  const missionInfo = MISSIONS_OVERVIEW.find((m) => m.id === 'myth_buster')!;
  const [index, setIndex] = useState(0);
  const [pickedAnswer, setPickedAnswer] = useState<'Myth' | 'Fact' | null>(null);
  const [bustedCount, setBustedCount] = useState(0);
  const [streak, setStreak] = useState(0);

  const isDone = index >= MYTH_BUSTER_QUESTIONS.length;
  const currentQ = MYTH_BUSTER_QUESTIONS[index];

  const handleGuess = (guess: 'Myth' | 'Fact') => {
    if (pickedAnswer || !currentQ) return;
    setPickedAnswer(guess);
    const matched = guess === currentQ.answerLabel;
    if (matched) {
      setBustedCount((c) => c + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    const nextIdx = index + 1;
    setIndex(nextIdx);
    setPickedAnswer(null);
    if (nextIdx >= MYTH_BUSTER_QUESTIONS.length) {
      onCompleteMission(
        'myth_buster',
        `Played Career Myth-Buster Show and reviewed ${MYTH_BUSTER_QUESTIONS.length} Class 10 myths & facts.`,
        missionInfo.skillsPractised
      );
    }
  };

  const handleReset = () => {
    setIndex(0);
    setPickedAnswer(null);
    setBustedCount(0);
    setStreak(0);
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <button
        type="button"
        onClick={onBackToHub}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 cursor-pointer min-h-[40px]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Games &amp; Missions</span>
      </button>

      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs">
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 px-6 sm:px-8 py-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-amber-50">
              {missionInfo.subtitle} · {missionInfo.durationLabel}
            </p>
            {streak >= 2 && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-white bg-black/20 px-2.5 py-1 rounded-lg">
                <Flame className="w-3.5 h-3.5" />
                <span className="font-mono tabular-nums">{streak} streak</span>
              </span>
            )}
          </div>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold">
            {missionInfo.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-amber-50 max-w-2xl">
            {missionInfo.description}
          </p>
        </div>

        <div className="p-6 sm:p-8">
          {!isDone && currentQ ? (
            <motion.div
              key={currentQ.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-4">
                <span className="font-mono tabular-nums">
                  Card {index + 1} of {MYTH_BUSTER_QUESTIONS.length}
                </span>
                <span>Tap Myth or Fact</span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 text-center">
                <p className="text-lg sm:text-2xl font-bold text-slate-900 leading-snug max-w-2xl mx-auto">
                  &ldquo;{currentQ.statement}&rdquo;
                </p>

                <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
                  <button
                    type="button"
                    disabled={pickedAnswer !== null}
                    onClick={() => handleGuess('Myth')}
                    className={`px-8 py-3.5 text-base font-bold rounded-2xl border transition-colors cursor-pointer min-h-[48px] ${
                      pickedAnswer === 'Myth'
                        ? currentQ.answerLabel === 'Myth'
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-amber-600 border-amber-600 text-white'
                        : 'bg-white border-slate-300 hover:border-orange-500 text-slate-900'
                    }`}
                  >
                    Myth (Not True)
                  </button>
                  <button
                    type="button"
                    disabled={pickedAnswer !== null}
                    onClick={() => handleGuess('Fact')}
                    className={`px-8 py-3.5 text-base font-bold rounded-2xl border transition-colors cursor-pointer min-h-[48px] ${
                      pickedAnswer === 'Fact'
                        ? currentQ.answerLabel === 'Fact'
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-amber-600 border-amber-600 text-white'
                        : 'bg-white border-slate-300 hover:border-sky-600 text-slate-900'
                    }`}
                  >
                    Fact (True)
                  </button>
                </div>
              </div>

              {pickedAnswer && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-5 rounded-2xl p-5 border ${
                    pickedAnswer === currentQ.answerLabel
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <p className="text-sm font-bold">
                    {pickedAnswer === currentQ.answerLabel
                      ? `Spot on! That one is a ${currentQ.answerLabel}.`
                      : `Good guess—this one is actually a ${currentQ.answerLabel}!`}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed">
                    {currentQ.explanation}
                  </p>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl cursor-pointer min-h-[44px]"
                    >
                      <span>
                        {index + 1 === MYTH_BUSTER_QUESTIONS.length
                          ? 'See Summary'
                          : 'Next Card'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Myth-Buster Round Complete!
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                    You spotted{' '}
                    <span className="font-mono tabular-nums font-bold">
                      {bustedCount} of {MYTH_BUSTER_QUESTIONS.length}
                    </span>{' '}
                    right away—and even the tricky ones helped clear up common Class 10 rumors!
                  </p>
                  <p className="mt-2 text-xs text-slate-600">
                    Skills practised: {missionInfo.skillsPractised.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl cursor-pointer min-h-[44px]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again</span>
                </button>
                <button
                  type="button"
                  onClick={() => onTryAnotherMission('bridge')}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-xl cursor-pointer min-h-[44px]"
                >
                  <span>Try Build a Bridge</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
}
