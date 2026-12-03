import { ArrowLeft, ArrowRight, CheckCircle2, Compass, RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { MISSIONS_OVERVIEW, STREAM_DAY_TRACKS } from '../../data/missionsData';
import { MissionId } from '../../types/futurequest';

interface StreamDayGameProps {
  onBackToHub: () => void;
  onTryAnotherMission: (nextMissionId: MissionId) => void;
  onCompleteMission: (
    missionId: MissionId,
    summary: string,
    skills: string[]
  ) => void;
}

export function StreamDayGame({
  onBackToHub,
  onTryAnotherMission,
  onCompleteMission,
}: StreamDayGameProps) {
  const missionInfo = MISSIONS_OVERVIEW.find((m) => m.id === 'stream_day')!;
  const [selectedTrackId, setSelectedTrackId] = useState(STREAM_DAY_TRACKS[0].id);
  const [roundIndex, setRoundIndex] = useState(0);
  const [pickedOutcomes, setPickedOutcomes] = useState<
    { label: string; outcome: string; energyNote: string }[]
  >([]);
  const [currentFeedback, setCurrentFeedback] = useState<{
    label: string;
    outcome: string;
    energyNote: string;
  } | null>(null);

  const track = STREAM_DAY_TRACKS.find((t) => t.id === selectedTrackId)!;
  const isFinished = roundIndex >= track.rounds.length;
  const currentRound = track.rounds[roundIndex];

  const handleSelectTrack = (id: typeof selectedTrackId) => {
    setSelectedTrackId(id);
    setRoundIndex(0);
    setPickedOutcomes([]);
    setCurrentFeedback(null);
  };

  const handleChooseOption = (choice: {
    label: string;
    outcome: string;
    energyNote: string;
  }) => {
    setCurrentFeedback(choice);
  };

  const handleNextRound = () => {
    if (!currentFeedback) return;
    const nextOutcomes = [...pickedOutcomes, currentFeedback];
    setPickedOutcomes(nextOutcomes);
    setCurrentFeedback(null);

    const nextIdx = roundIndex + 1;
    setRoundIndex(nextIdx);
    if (nextIdx >= track.rounds.length) {
      onCompleteMission(
        'stream_day',
        `Played "${track.title}" simulator and explored daily choices.`,
        missionInfo.skillsPractised
      );
    }
  };

  const handleReplay = () => {
    setRoundIndex(0);
    setPickedOutcomes([]);
    setCurrentFeedback(null);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <button
        type="button"
        onClick={onBackToHub}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 cursor-pointer min-h-[40px]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Games &amp; Missions</span>
      </button>

      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs">
        <div className="bg-gradient-to-r from-indigo-600 via-sky-600 to-teal-600 px-6 sm:px-8 py-6 text-white">
          <p className="text-xs font-semibold text-indigo-100">
            {missionInfo.subtitle} · {missionInfo.durationLabel}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold">
            {missionInfo.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-sky-50 max-w-2xl">
            {missionInfo.description}
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 mb-2.5">
              Pick a stream day to experience:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {STREAM_DAY_TRACKS.map((t) => {
                const active = t.id === selectedTrackId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTrack(t.id)}
                    className={`text-left p-3.5 rounded-2xl border transition-colors cursor-pointer ${
                      active
                        ? 'bg-indigo-50 border-indigo-600 text-indigo-950'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <p className="font-bold text-sm">{t.title}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{t.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {!isFinished && currentRound ? (
            <motion.div
              key={`${track.id}-${roundIndex}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-indigo-700 mb-3">
                <span>{currentRound.timeOfDay}</span>
                <span className="font-mono tabular-nums">
                  Moment {roundIndex + 1} of {track.rounds.length}
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {currentRound.prompt}
              </h2>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {currentRound.choices.map((choice) => {
                  const chosen = currentFeedback?.label === choice.label;
                  return (
                    <button
                      key={choice.label}
                      type="button"
                      onClick={() => handleChooseOption(choice)}
                      className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                        chosen
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'bg-white border-slate-200 hover:border-indigo-400 text-slate-800'
                      }`}
                    >
                      <p className="font-semibold text-sm sm:text-base">
                        {choice.label}
                      </p>
                    </button>
                  );
                })}
              </div>

              {currentFeedback && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 bg-white border border-indigo-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-bold text-emerald-700">
                      {currentFeedback.energyNote}
                    </p>
                    <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                      {currentFeedback.outcome}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleNextRound}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors cursor-pointer shrink-0 min-h-[44px]"
                  >
                    <span>
                      {roundIndex + 1 === track.rounds.length
                        ? 'See Day Summary'
                        : 'Next Moment'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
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
                    You completed {track.title}!
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                    {track.takeaway}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {pickedOutcomes.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-emerald-200 rounded-xl p-3.5"
                  >
                    <p className="text-xs font-bold text-indigo-700">
                      {item.energyNote}
                    </p>
                    <p className="mt-1 text-xs text-slate-700 leading-relaxed">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-emerald-200 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-700">
                  <Sparkles className="w-3.5 h-3.5 inline mr-1 text-emerald-700" />
                  Skills practised: {missionInfo.skillsPractised.join(' · ')}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl cursor-pointer min-h-[40px]"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Replay This Day</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onTryAnotherMission('myth_buster')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl cursor-pointer min-h-[40px]"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Try Myth-Buster Game</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
}
