import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import {
  BRIDGE_LOADS,
  BRIDGE_MATERIALS,
  BRIDGE_SHAPES,
  MISSIONS_OVERVIEW,
} from '../../data/missionsData';
import { MissionId } from '../../types/futurequest';
import { PlainTerm } from '../PlainTerm';

interface BridgeMissionProps {
  onBackToHub: () => void;
  onTryAnotherMission: (nextMissionId: MissionId) => void;
  onCompleteMission: (
    missionId: MissionId,
    summary: string,
    skills: string[]
  ) => void;
}

export function BridgeMission({
  onBackToHub,
  onTryAnotherMission,
  onCompleteMission,
}: BridgeMissionProps) {
  const missionInfo = MISSIONS_OVERVIEW.find((m) => m.id === 'bridge')!;
  const [shapeId, setShapeId] = useState<'flat_beam' | 'arch' | 'triangle_truss'>('flat_beam');
  const [materialId, setMaterialId] = useState<'bamboo_rope' | 'treated_timber' | 'steel_timber'>('bamboo_rope');
  const [loadId, setLoadId] = useState<'walkers' | 'bicycles' | 'supply_cart'>('walkers');
  const [tested, setTested] = useState(false);

  const selectedShape = BRIDGE_SHAPES.find((s) => s.id === shapeId)!;
  const selectedMaterial = BRIDGE_MATERIALS.find((m) => m.id === materialId)!;
  const selectedLoad = BRIDGE_LOADS.find((l) => l.id === loadId)!;

  const totalStrength = selectedShape.strengthRating + selectedMaterial.strengthBonus;
  const holdsSteady = totalStrength >= selectedLoad.requiredScore;
  const closeMatch = totalStrength === selectedLoad.requiredScore - 1;

  const handleTestBridge = () => {
    setTested(true);
    const outcomeText = holdsSteady
      ? `Built a ${selectedShape.name} using ${selectedMaterial.name} and tested it for ${selectedLoad.label}.`
      : `Tested a ${selectedShape.name} (${selectedMaterial.name}) with ${selectedLoad.label} and observed how load affects shape.`;
    onCompleteMission('bridge', outcomeText, missionInfo.skillsPractised);
  };

  const handleReset = () => {
    setShapeId('flat_beam');
    setMaterialId('bamboo_rope');
    setLoadId('walkers');
    setTested(false);
  };

  const deckStrokeColor =
    materialId === 'bamboo_rope'
      ? '#b45309'
      : materialId === 'treated_timber'
        ? '#78350f'
        : '#334155';

  const sagOffset = tested && !holdsSteady ? 14 : 0;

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
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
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
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Visual Stage */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs text-slate-600 mb-3">
                <span className="font-semibold text-slate-800">
                  Bridge Prototype Preview
                </span>
                <span className="font-mono tabular-nums">
                  Test Load: {selectedLoad.weightKg} kg
                </span>
              </div>

              <svg
                viewBox="0 0 560 220"
                className="w-full h-auto rounded-xl bg-gradient-to-b from-sky-50 to-sky-100 border border-slate-200"
                role="img"
                aria-label={`Bridge diagram showing ${selectedShape.name} made of ${selectedMaterial.name}`}
              >
                {/* River water */}
                <path
                  d="M 110 175 Q 280 165 450 175 L 450 220 L 110 220 Z"
                  fill="#bae6fd"
                />
                {/* Left and Right Banks */}
                <path d="M 0 135 L 140 135 L 115 220 L 0 220 Z" fill="#86efac" />
                <path d="M 420 135 L 560 135 L 560 220 L 445 220 Z" fill="#86efac" />

                {/* Concrete supports */}
                <rect x="115" y="128" width="28" height="18" rx="3" fill="#64748b" />
                <rect x="417" y="128" width="28" height="18" rx="3" fill="#64748b" />

                {/* Shape Geometry */}
                {shapeId === 'arch' && (
                  <path
                    d={`M 130 132 Q 280 ${82 + sagOffset} 430 132`}
                    fill="none"
                    stroke={deckStrokeColor}
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                )}

                {shapeId === 'triangle_truss' && (
                  <g stroke={deckStrokeColor} strokeWidth="5" fill="none">
                    <line x1="160" y1="88" x2="400" y2="88" />
                    <polyline
                      points={`130,130 160,88 205,${130 + sagOffset * 0.4} 250,88 280,${130 + sagOffset * 0.5} 310,88 355,${130 + sagOffset * 0.4} 400,88 430,130`}
                    />
                  </g>
                )}

                {/* Main Deck */}
                <path
                  d={`M 125 130 Q 280 ${130 + sagOffset} 435 130`}
                  fill="none"
                  stroke={deckStrokeColor}
                  strokeWidth="12"
                  strokeLinecap="round"
                />

                {/* Load marker */}
                <g transform={`translate(280, ${102 + sagOffset * 0.5})`}>
                  <rect
                    x="-46"
                    y="-16"
                    width="92"
                    height="24"
                    rx="6"
                    fill={
                      !tested
                        ? '#0369a1'
                        : holdsSteady
                          ? '#047857'
                          : '#b45309'
                    }
                  />
                  <text
                    x="0"
                    y="0"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {selectedLoad.weightKg} kg load
                  </text>
                </g>
              </svg>

              <PlainTerm termKey="prototype" />
            </div>

            {tested && (
              <div
                className={`rounded-2xl p-5 border ${
                  holdsSteady
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-bold text-base">
                      {holdsSteady
                        ? 'Your bridge held steady!'
                        : closeMatch
                          ? 'It wobbled a little under that weight!'
                          : 'That load was too heavy for this setup!'}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed">
                      {holdsSteady
                        ? `Great testing! Your ${selectedShape.name} paired with ${selectedMaterial.name} carried ${selectedLoad.weightKg} kg smoothly. ${selectedShape.plainExplanation}`
                        : `Notice why it dipped in the middle: a ${selectedShape.name} with ${selectedMaterial.name} handles lighter loads best. Real engineers test early designs to spot bending before anyone crosses—try a curved arch, a triangle truss, or stronger material!`}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-black/10">
                  <p className="text-xs font-semibold">What you practised</p>
                  <p className="mt-1 text-xs leading-relaxed">
                    {missionInfo.skillsPractised.join(' · ')}
                  </p>
                  <p className="mt-2 text-xs text-slate-700">
                    Remember: trying ideas and seeing what bends is how learning works—this never grades your ability.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Controls Deck */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <h2 className="text-sm font-bold text-slate-900 mb-2">
                1. Choose a bridge shape
              </h2>
              <div className="space-y-2">
                {BRIDGE_SHAPES.map((shape) => (
                  <button
                    key={shape.id}
                    type="button"
                    onClick={() => {
                      setShapeId(shape.id);
                      setTested(false);
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      shapeId === shape.id
                        ? 'bg-sky-50 border-sky-700 text-slate-900'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm">{shape.name}</span>
                      <span className="text-xs text-slate-500">{shape.costNote}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {shape.plainExplanation}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-bold text-slate-900 mb-2">
                2. Choose a material
              </h2>
              <div className="space-y-2">
                {BRIDGE_MATERIALS.map((mat) => (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => {
                      setMaterialId(mat.id);
                      setTested(false);
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      materialId === mat.id
                        ? 'bg-sky-50 border-sky-700 text-slate-900'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm">{mat.name}</span>
                      <span className="text-xs text-slate-500">{mat.weatherNote}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {mat.plainExplanation}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-bold text-slate-900 mb-2">
                3. Pick what will cross the bridge
              </h2>
              <div className="grid grid-cols-1 gap-2">
                {BRIDGE_LOADS.map((load) => (
                  <button
                    key={load.id}
                    type="button"
                    onClick={() => {
                      setLoadId(load.id);
                      setTested(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition-colors cursor-pointer min-h-[44px] ${
                      loadId === load.id
                        ? 'bg-sky-50 border-sky-700 text-slate-900 font-semibold'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    {load.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleTestBridge}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
              >
                <span>Test My Bridge</span>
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
            Finished exploring structures? Try another short mission.
          </p>
          <button
            type="button"
            onClick={() => onTryAnotherMission('business')}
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
