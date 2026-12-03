import { ArrowLeft, ArrowRight, CheckCircle2, CloudRain, RotateCcw, Sun } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_PRODUCTS, MISSIONS_OVERVIEW } from '../../data/missionsData';
import { MissionId } from '../../types/futurequest';
import { PlainTerm } from '../PlainTerm';

interface BusinessMissionProps {
  onBackToHub: () => void;
  onTryAnotherMission: (nextMissionId: MissionId) => void;
  onCompleteMission: (
    missionId: MissionId,
    summary: string,
    skills: string[]
  ) => void;
}

export function BusinessMission({
  onBackToHub,
  onTryAnotherMission,
  onCompleteMission,
}: BusinessMissionProps) {
  const missionInfo = MISSIONS_OVERVIEW.find((m) => m.id === 'business')!;
  const [productId, setProductId] = useState<'lemon_cooler' | 'notebooks' | 'herb_pots'>('lemon_cooler');
  const [quantity, setQuantity] = useState(30);
  const [sellingPrice, setSellingPrice] = useState(25);
  const [weather, setWeather] = useState<'sunny' | 'rainy'>('sunny');
  const [simulated, setSimulated] = useState(false);

  const product = BUSINESS_PRODUCTS.find((p) => p.id === productId)!;

  const handleSelectProduct = (id: 'lemon_cooler' | 'notebooks' | 'herb_pots') => {
    const next = BUSINESS_PRODUCTS.find((p) => p.id === id)!;
    setProductId(id);
    setQuantity(next.defaultQuantity);
    setSellingPrice(next.defaultPrice);
    setSimulated(false);
  };

  // Simple realistic price sensitivity: much higher prices reduce buyers
  const priceRatio = sellingPrice / product.defaultPrice;
  const pricePenalty = priceRatio > 1.25 ? 0.65 : priceRatio > 1.1 ? 0.85 : 1;
  const baseFactor =
    weather === 'sunny' ? product.sunnyDemandFactor : product.rainyDemandFactor;
  const itemsSold = Math.min(
    quantity,
    Math.max(1, Math.round(quantity * baseFactor * pricePenalty))
  );

  const totalSpent = quantity * product.costPerItem;
  const moneyIn = itemsSold * sellingPrice;
  const difference = moneyIn - totalSpent;
  const unsold = quantity - itemsSold;

  const handleRunDay = () => {
    setSimulated(true);
    const summary = `Planned a weekend stall selling ${quantity} ${product.name.split(' (')[0]} at ₹${sellingPrice} each (${weather} day).`;
    onCompleteMission('business', summary, missionInfo.skillsPractised);
  };

  const handleReset = () => {
    handleSelectProduct('lemon_cooler');
    setWeather('sunny');
    setSimulated(false);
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
          {/* Controls */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <h2 className="text-sm font-bold text-slate-900 mb-2">
                1. Pick what to offer at your stall
              </h2>
              <div className="space-y-2">
                {BUSINESS_PRODUCTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectProduct(item.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      productId === item.id
                        ? 'bg-sky-50 border-sky-700 text-slate-900'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm">{item.name}</span>
                      <span className="text-xs font-mono tabular-nums text-slate-600">
                        Cost: ₹{item.costPerItem}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {item.tip}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
              <div>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <label htmlFor="qty-slider" className="font-semibold text-slate-800">
                    2. How many will you prepare?
                  </label>
                  <span className="font-mono tabular-nums font-bold text-slate-900">
                    {quantity} items
                  </span>
                </div>
                <input
                  id="qty-slider"
                  type="range"
                  min={10}
                  max={50}
                  step={2}
                  value={quantity}
                  onChange={(e) => {
                    setQuantity(Number(e.target.value));
                    setSimulated(false);
                  }}
                  className="w-full accent-sky-700 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>10 items</span>
                  <span>50 items</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <label htmlFor="price-slider" className="font-semibold text-slate-800">
                    3. Set your selling price
                  </label>
                  <span className="font-mono tabular-nums font-bold text-slate-900">
                    ₹{sellingPrice} each
                  </span>
                </div>
                <input
                  id="price-slider"
                  type="range"
                  min={product.suggestedPriceMin}
                  max={product.suggestedPriceMax}
                  step={5}
                  value={sellingPrice}
                  onChange={(e) => {
                    setSellingPrice(Number(e.target.value));
                    setSimulated(false);
                  }}
                  className="w-full accent-sky-700 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>₹{product.suggestedPriceMin} (Low)</span>
                  <span>₹{product.suggestedPriceMax} (High)</span>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-800 mb-2">
                  4. Test weekend weather
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setWeather('sunny');
                      setSimulated(false);
                    }}
                    className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium cursor-pointer min-h-[44px] ${
                      weather === 'sunny'
                        ? 'bg-white border-sky-700 text-sky-900'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <Sun className="w-4 h-4" />
                    <span>Sunny Crowd</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setWeather('rainy');
                      setSimulated(false);
                    }}
                    className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium cursor-pointer min-h-[44px] ${
                      weather === 'rainy'
                        ? 'bg-white border-sky-700 text-sky-900'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <CloudRain className="w-4 h-4" />
                    <span>Rainy Day</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleRunDay}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
              >
                <span>Open Stall for the Day</span>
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

          {/* Cash Flow Preview */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
              <h2 className="text-base font-bold text-slate-900">
                Your Stall Money Notebook
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Simple view of money going out before the stall and money coming in from buyers.
              </p>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-slate-200">
                  <span className="text-slate-600">
                    Money spent on supplies ({quantity} × ₹{product.costPerItem})
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    ₹{totalSpent}
                  </span>
                </div>

                {simulated ? (
                  <>
                    <div className="flex items-center justify-between py-2 border-b border-slate-200">
                      <span className="text-slate-600">
                        Items bought ({itemsSold} of {quantity} sold at ₹{sellingPrice})
                      </span>
                      <span className="font-mono tabular-nums font-semibold text-slate-900">
                        ₹{moneyIn}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-slate-200">
                      <span className="text-slate-600">Items left over</span>
                      <span className="font-mono tabular-nums text-slate-700">
                        {unsold}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-bold text-slate-900">
                        {difference >= 0 ? 'Leftover earnings (Profit)' : 'Shortfall (Loss)'}
                      </span>
                      <span
                        className={`font-mono tabular-nums font-bold text-lg ${
                          difference >= 0 ? 'text-emerald-700' : 'text-amber-800'
                        }`}
                      >
                        {difference >= 0 ? `+₹${difference}` : `-₹${Math.abs(difference)}`}
                      </span>
                    </div>
                  </>
                ) : (
                  <p className="py-4 text-xs text-slate-500">
                    Click &ldquo;Open Stall for the Day&rdquo; to see how many items sell and what remains after costs!
                  </p>
                )}
              </div>

              <PlainTerm termKey="revenue" />
            </div>

            {simulated && (
              <div
                className={`rounded-2xl p-5 border ${
                  difference >= 0
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-base">
                      {difference >= 0
                        ? 'Your stall covered its costs!'
                        : 'Expenses were higher than sales today'}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed">
                      {difference >= 0
                        ? `On a ${weather} day, selling ${itemsSold} items at ₹${sellingPrice} brought in ₹${moneyIn}, leaving ₹${difference} after paying ₹${totalSpent} for supplies.`
                        : `Because it was a ${weather} day${pricePenalty < 1 ? ' and the price felt a bit steep' : ''}, only ${itemsSold} items sold. Adjusting how much you prepare or picking items that keep longer helps reduce risk!`}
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
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Want to try investigation and storytelling next?
          </p>
          <button
            type="button"
            onClick={() => onTryAnotherMission('evidence')}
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
