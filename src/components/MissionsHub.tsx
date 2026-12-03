import { ArrowRight, CheckCircle2, Gamepad2 } from 'lucide-react';
import { useState } from 'react';
import { MISSIONS_OVERVIEW } from '../data/missionsData';
import { MissionCompletionRecord, MissionId } from '../types/futurequest';

interface MissionsHubProps {
  completedMissions: MissionCompletionRecord[];
  onSelectMission: (missionId: MissionId) => void;
}

export function MissionsHub({
  completedMissions,
  onSelectMission,
}: MissionsHubProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="rounded-3xl bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 p-6 sm:p-8 text-white">
        <p className="text-xs font-semibold text-amber-50">
          Zero Coding Needed · 2–4 Minutes Each
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-bold">
          Interactive Games &amp; Missions
        </h1>
        <p className="mt-2 text-sm sm:text-base text-amber-50 max-w-2xl">
          Try stream life simulators, bust common career myths, design a footbridge, run a weekend stall, or solve a garden mystery. No grades—just playful discovery!
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MISSIONS_OVERVIEW.map((mission) => {
          const completed = completedMissions.find(
            (m) => m.missionId === mission.id
          );
          const imgFailed = failedImages[mission.id];

          return (
            <article
              key={mission.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div>
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden border-b border-slate-200">
                  {!imgFailed ? (
                    <img
                      src={mission.image}
                      alt={mission.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [mission.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-amber-50 to-slate-100">
                      <Gamepad2 className="w-8 h-8 text-orange-600 mb-2" />
                      <p className="text-sm font-semibold text-slate-800">
                        {mission.title}
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={`font-semibold ${mission.accentText}`}>
                      {mission.subtitle}
                    </span>
                    {completed && (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Played</span>
                      </span>
                    )}
                  </div>
                  <h2 className="mt-1.5 text-xl font-bold text-slate-900">
                    {mission.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {mission.durationLabel}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {mission.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectMission(mission.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
                >
                  <span>{completed ? 'Play Again' : 'Play Now'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
