import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AppScreen } from '../types/futurequest';

interface TopBarProps {
  currentScreen: AppScreen;
  onboardingCompleted: boolean;
  onNavigate: (screen: AppScreen) => void;
  onOpenSettings: () => void;
}

const NAV_ITEMS: { screen: AppScreen; label: string }[] = [
  { screen: 'dashboard', label: 'Dashboard' },
  { screen: 'exploration_results', label: 'Explore' },
  { screen: 'roadmap', label: 'Roadmap' },
  { screen: 'missions_hub', label: 'Games' },
  { screen: 'campus_hub', label: 'Campus Hub' },
  { screen: 'futureguide', label: 'FutureGuide' },
];

export function TopBar({
  currentScreen,
  onboardingCompleted,
  onNavigate,
  onOpenSettings,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAreaActive =
    currentScreen === 'exploration_results' ||
    currentScreen === 'all_areas' ||
    currentScreen === 'area_detail';

  const isMissionActive =
    currentScreen === 'missions_hub' || currentScreen === 'mission_detail';

  const handleLinkClick = (screen: AppScreen) => {
    setMobileMenuOpen(false);
    onNavigate(screen);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() =>
            handleLinkClick(onboardingCompleted ? 'dashboard' : 'welcome')
          }
          className="text-lg font-extrabold tracking-tight text-slate-900 hover:text-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-700 rounded-md px-1"
        >
          FutureQuest AI
        </button>

        {onboardingCompleted ? (
          <>
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-slate-600"
            >
              {NAV_ITEMS.map((item) => {
                const active =
                  item.screen === currentScreen ||
                  (item.screen === 'exploration_results' && isAreaActive) ||
                  (item.screen === 'missions_hub' && isMissionActive);

                return (
                  <button
                    key={item.screen}
                    type="button"
                    onClick={() => handleLinkClick(item.screen)}
                    className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-700 ${
                      active
                        ? 'border-indigo-700 text-indigo-950 font-semibold'
                        : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleLinkClick('passport')}
                className={`px-4 py-2 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-700 min-h-[40px] ${
                  currentScreen === 'passport'
                    ? 'bg-slate-900 text-white'
                    : 'bg-indigo-700 hover:bg-indigo-800 text-white'
                }`}
              >
                My Passport
              </button>
              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden p-2.5 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </>
        ) : (
          <>
            <nav
              aria-label="Preview navigation"
              className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
            >
              <button
                type="button"
                onClick={() => handleLinkClick('all_areas')}
                className="py-1.5 border-b-2 border-transparent hover:text-slate-900 hover:border-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Browse Areas
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('roadmap')}
                className="py-1.5 border-b-2 border-transparent hover:text-slate-900 hover:border-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Roadmap
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('missions_hub')}
                className="py-1.5 border-b-2 border-transparent hover:text-slate-900 hover:border-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Games
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('campus_hub')}
                className="py-1.5 border-b-2 border-transparent hover:text-slate-900 hover:border-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Campus Hub
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('futureguide')}
                className="py-1.5 border-b-2 border-transparent hover:text-slate-900 hover:border-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                FutureGuide
              </button>
            </nav>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenSettings}
                className="px-4 py-2 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
              >
                Settings
              </button>
              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden p-2.5 text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </>
        )}
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1"
        >
          {(onboardingCompleted
            ? NAV_ITEMS
            : [
                { screen: 'welcome' as AppScreen, label: 'Welcome' },
                { screen: 'all_areas' as AppScreen, label: 'Browse Areas' },
                { screen: 'roadmap' as AppScreen, label: 'Roadmap' },
                { screen: 'missions_hub' as AppScreen, label: 'Games' },
                { screen: 'campus_hub' as AppScreen, label: 'Campus Hub' },
                { screen: 'futureguide' as AppScreen, label: 'FutureGuide' },
              ]
          ).map((item) => {
            const active =
              item.screen === currentScreen ||
              (item.screen === 'exploration_results' && isAreaActive) ||
              (item.screen === 'missions_hub' && isMissionActive);
            return (
              <button
                key={item.screen}
                type="button"
                onClick={() => handleLinkClick(item.screen)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors min-h-[44px] cursor-pointer ${
                  active
                    ? 'bg-indigo-50 text-indigo-800 font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSettings();
            }}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 min-h-[44px] cursor-pointer"
          >
            Settings &amp; Language
          </button>
        </nav>
      )}
    </header>
  );
}
