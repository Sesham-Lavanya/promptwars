import { ArrowLeft, ArrowRight, Check, CheckCircle2, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import {
  EVIDENCE_CLUES,
  EVIDENCE_SUMMARIES,
  MISSIONS_OVERVIEW,
} from '../../data/missionsData';
import { MissionId } from '../../types/futurequest';
import { PlainTerm } from '../PlainTerm';

interface EvidenceMissionProps {
  onBackToHub: () => void;
  onTryAnotherMission: (nextMissionId: MissionId) => void;
  onCompleteMission: (
    missionId: MissionId,
    summary: string,
    skills: string[]
  ) => void;
}

export function EvidenceMission({
  onBackToHub,
  onTryAnotherMission,
  onCompleteMission,
}: EvidenceMissionProps) {
  const missionInfo = MISSIONS_OVERVIEW.find((m) => m.id === 'evidence')!;
  const [selectedClueIds, setSelectedClueIds] = useState<string[]>([]);
  const [selectedSummaryId, setSelectedSummaryId] = useState<string>('sum_dog');
  const [submitted, setSubmitted] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleClue = (id: string) => {
    setSubmitted(false);
    setSelectedClueIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const usefulIds = EVIDENCE_CLUES.filter((c) => c.isUseful).map((c) => c.id);
  const pickedUsefulCount = selectedClueIds.filter((id) =>
    usefulIds.includes(id)
  ).length;
  const pickedDistractorCount = selectedClueIds.filter(
    (id) => !usefulIds.includes(id)
  ).length;

  const chosenSummary =
    EVIDENCE_SUMMARIES.find((s) => s.id === selectedSummaryId) ??
    EVIDENCE_SUMMARIES[0];

  const handleCheck = () => {
    setSubmitted(true);
    const summary = `Reviewed garden clues (${pickedUsefulCount}/3 key observations selected) and chose a summary.`;
    onCompleteMission('evidence', summary, missionInfo.skillsPractised);
  };

  const handleReset = () => {
    setSelectedClueIds([]);
    setSelectedSummaryId('sum_dog');
    setSubmitted(false);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <button
        type="button"
        onClick={onBackToHub}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 cursor-pointer min-h-[40px]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Missions</span>
      </button>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="pb-6 border-b border-slate-200">
          <p className="text-xs font-semibold text-sky-700">
            {missionInfo.subtitle} · {missionInfo.durationLabel}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">
            {missionInfo.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            {missionInfo.description}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
              {!imgFailed ? (
                <img
                  src={missionInfo.image}
                  alt={missionInfo.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full aspect-[4/3] object-cover"
                />
              ) : (
                <div className="aspect-[4/3] flex items-center justify-center p-6 text-center text-sm text-slate-600">
                  School garden corner with an overturned watering can and muddy prints
                </div>
              )}
              <div className="p-4 text-xs text-slate-600 leading-relaxed">
                Look closely at the garden scene, then pick the notes on the right that count as useful evidence.
                <PlainTerm termKey="evidence" />
              </div>
            </div>

            {submitted && (
              <div
                className={`rounded-2xl p-5 border ${
                  pickedUsefulCount === 3 &&
                  pickedDistractorCount === 0 &&
                  chosenSummary.isBalanced
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-sky-50 border-sky-200 text-slate-900'
                }`}
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-sky-800" />
                  <div>
                    <h2 className="font-bold text-base">
                      Reflection on Your Investigation
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed">
                      You spotted{' '}
                      <span className="font-semibold font-mono tabular-nums">
                        {pickedUsefulCount} of 3
                      </span>{' '}
                      key garden clues. {chosenSummary.feedback}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-black/10">
                  <p className="text-xs font-semibold">What you practised</p>
                  <p className="mt-1 text-xs leading-relaxed">
                    {missionInfo.skillsPractised.join(' · ')}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-sm font-bold text-slate-900 mb-2">
                1. Which notes are useful facts for understanding what happened?
              </h2>
              <p className="text-xs text-slate-600 mb-3">
                Select the statements that directly help explain the tipped watering can.
              </p>
              <div className="space-y-2.5">
                {EVIDENCE_CLUES.map((clue) => {
                  const selected = selectedClueIds.includes(clue.id);
                  return (
                    <div key={clue.id}>
                      <button
                        type="button"
                        onClick={() => toggleClue(clue.id)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                          selected
                            ? 'bg-sky-50 border-sky-700 text-slate-900'
                            : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                        }`}
                      >
                        <span className="text-sm leading-relaxed">{clue.statement}</span>
                        <span
                          className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                            selected
                              ? 'bg-sky-700 border-sky-700 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {selected && <Check className="w-3.5 h-3.5" />}
                        </span>
                      </button>

                      {submitted && (
                        <p
                          className={`mt-1 px-3 text-xs leading-relaxed ${
                            clue.isUseful ? 'text-emerald-800' : 'text-slate-600'
                          }`}
                        >
                          {clue.isUseful ? 'Useful clue: ' : 'Not direct evidence: '}
                          {clue.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-bold text-slate-900 mb-2">
                2. Choose the clearest summary to tell the garden teacher
              </h2>
              <div className="space-y-2">
                {EVIDENCE_SUMMARIES.map((sum) => (
                  <button
                    key={sum.id}
                    type="button"
                    onClick={() => {
                      setSelectedSummaryId(sum.id);
                      setSubmitted(false);
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border text-sm leading-relaxed transition-colors cursor-pointer ${
                      selectedSummaryId === sum.id
                        ? 'bg-sky-50 border-sky-700 text-slate-900 font-medium'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    {sum.text}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCheck}
                disabled={selectedClueIds.length === 0}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-xl transition-colors cursor-pointer min-h-[44px]"
              >
                <span>
                  {selectedClueIds.length === 0
                    ? 'Select at least 1 clue above'
                    : 'Review My Explanation'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Try Again</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Want to test shapes and engineering next?
          </p>
          <button
            type="button"
            onClick={() => onTryAnotherMission('bridge')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer min-h-[44px]"
          >
            <span>Try Another Mission</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  );
}
