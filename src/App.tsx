import { useEffect, useState } from 'react';
import { AreaDetailScreen } from './components/AreaDetailScreen';
import { CampusHubScreen } from './components/CampusHubScreen';
import { CareerPassportScreen } from './components/CareerPassportScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { ExplorationResultsScreen } from './components/ExplorationResultsScreen';
import { FutureGuideScreen } from './components/FutureGuideScreen';
import { BridgeMission } from './components/missions/BridgeMission';
import { BusinessMission } from './components/missions/BusinessMission';
import { EvidenceMission } from './components/missions/EvidenceMission';
import { MythBusterGame } from './components/missions/MythBusterGame';
import { StreamDayGame } from './components/missions/StreamDayGame';
import { MissionsHub } from './components/MissionsHub';
import { OnboardingFlow } from './components/OnboardingFlow';
import { RoadmapScreen } from './components/RoadmapScreen';
import { SettingsModal } from './components/SettingsModal';
import { TopBar } from './components/TopBar';
import { getRoadmapByAreaId } from './data/roadmapData';
import {
  loadAppState,
  loadRiyaSampleState,
  resetAppState,
  saveAppState,
} from './services/storageService';
import {
  AppScreen,
  AppState,
  CampusTab,
  ChatMessage,
  ExplorationAreaId,
  MissionId,
  PassportReflections,
  RoadmapTrackId,
  UserProfile,
} from './types/futurequest';

export default function App() {
  const [appState, setAppState] = useState<AppState>(() => loadAppState());
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(() =>
    loadAppState().profile.onboardingCompleted ? 'dashboard' : 'welcome'
  );
  const [selectedAreaId, setSelectedAreaId] =
    useState<ExplorationAreaId>('engineering_design');
  const [selectedMissionId, setSelectedMissionId] =
    useState<MissionId>('stream_day');
  const [campusTab, setCampusTab] = useState<CampusTab>('seniors');
  const [pendingAIPrompt, setPendingAIPrompt] = useState<string | null>(null);
  const [pendingVoiceOpen, setPendingVoiceOpen] = useState(false);
  const [pendingRoadmapId, setPendingRoadmapId] =
    useState<RoadmapTrackId | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  const updateProfile = (partial: Partial<UserProfile>) => {
    setAppState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...partial },
    }));
  };

  const handleCompleteOnboarding = () => {
    setAppState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        name: prev.profile.name.trim() || 'Explorer',
        onboardingCompleted: true,
      },
    }));
    setCurrentScreen('exploration_results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadRiyaDemo = () => {
    const riya = loadRiyaSampleState();
    setAppState(riya);
    setCurrentScreen('exploration_results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProfile = () => {
    const fresh = resetAppState();
    setAppState(fresh);
    setCurrentScreen('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (screen: AppScreen) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCampusTab = (tab: CampusTab) => {
    setCampusTab(tab);
    setCurrentScreen('campus_hub');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskAIWithPrompt = (question: string) => {
    setPendingAIPrompt(question);
    setCurrentScreen('futureguide');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArea = (areaId: ExplorationAreaId) => {
    setSelectedAreaId(areaId);
    setAppState((prev) => {
      const alreadyExplored = prev.passport.exploredAreaIds.includes(areaId);
      return {
        ...prev,
        passport: {
          ...prev.passport,
          lastViewedAreaId: areaId,
          exploredAreaIds: alreadyExplored
            ? prev.passport.exploredAreaIds
            : [...prev.passport.exploredAreaIds, areaId],
        },
      };
    });
    setCurrentScreen('area_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectMission = (missionId: MissionId) => {
    setSelectedMissionId(missionId);
    setCurrentScreen('mission_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteMission = (
    missionId: MissionId,
    summary: string,
    skills: string[]
  ) => {
    setAppState((prev) => {
      const existing = prev.passport.completedMissions.find(
        (m) => m.missionId === missionId
      );
      const updatedMissions = existing
        ? prev.passport.completedMissions.map((m) =>
            m.missionId === missionId
              ? {
                  ...m,
                  attempts: m.attempts + 1,
                  completedAt: new Date().toISOString(),
                  lastSummary: summary,
                }
              : m
          )
        : [
            ...prev.passport.completedMissions,
            {
              missionId,
              attempts: 1,
              completedAt: new Date().toISOString(),
              lastSummary: summary,
            },
          ];

      const mergedSkills = Array.from(
        new Set([...prev.passport.skillsPractised, ...skills])
      );

      return {
        ...prev,
        passport: {
          ...prev.passport,
          completedMissions: updatedMissions,
          skillsPractised: mergedSkills,
        },
      };
    });
  };

  const handleUpdateReflections = (partial: Partial<PassportReflections>) => {
    setAppState((prev) => ({
      ...prev,
      passport: {
        ...prev.passport,
        reflections: { ...prev.passport.reflections, ...partial },
      },
    }));
  };

  const handleAddQuestion = (question: string) => {
    setAppState((prev) => {
      if (prev.passport.questionsToInvestigate.includes(question)) {
        return prev;
      }
      return {
        ...prev,
        passport: {
          ...prev.passport,
          questionsToInvestigate: [
            ...prev.passport.questionsToInvestigate,
            question,
          ],
        },
      };
    });
  };

  const handleRemoveQuestion = (index: number) => {
    setAppState((prev) => ({
      ...prev,
      passport: {
        ...prev.passport,
        questionsToInvestigate: prev.passport.questionsToInvestigate.filter(
          (_, i) => i !== index
        ),
      },
    }));
  };

  const handleAppendMessages = (messages: ChatMessage[]) => {
    setAppState((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, ...messages],
    }));
  };

  const handleSelectRoadmap = (id: RoadmapTrackId) => {
    setPendingRoadmapId(id);
    setAppState((prev) => ({
      ...prev,
      passport: {
        ...prev.passport,
        activeRoadmapId: id,
      },
    }));
  };

  const handleToggleRoadmapStep = (stepId: string) => {
    setAppState((prev) => {
      const existing = prev.passport.completedRoadmapSteps ?? [];
      const updated = existing.includes(stepId)
        ? existing.filter((id) => id !== stepId)
        : [...existing, stepId];
      return {
        ...prev,
        passport: {
          ...prev.passport,
          completedRoadmapSteps: updated,
        },
      };
    });
  };

  const handleOpenRoadmapForArea = (areaId: ExplorationAreaId) => {
    const roadmapId = getRoadmapByAreaId(areaId);
    handleSelectRoadmap(roadmapId);
    handleNavigate('roadmap');
  };

  const isOnboardingScreen =
    currentScreen === 'welcome' ||
    currentScreen === 'onboarding_registration' ||
    currentScreen === 'onboarding_language' ||
    currentScreen === 'onboarding_subjects' ||
    currentScreen === 'onboarding_hobbies';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        currentScreen={currentScreen}
        onboardingCompleted={appState.profile.onboardingCompleted}
        onNavigate={handleNavigate}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <div className="flex-1">
        {isOnboardingScreen && (
          <OnboardingFlow
            screen={currentScreen}
            profile={appState.profile}
            onUpdateProfile={updateProfile}
            onNavigate={handleNavigate}
            onCompleteOnboarding={handleCompleteOnboarding}
            onLoadRiyaDemo={handleLoadRiyaDemo}
          />
        )}

        {currentScreen === 'dashboard' && (
          <DashboardScreen
            profile={appState.profile}
            passport={appState.passport}
            onNavigate={handleNavigate}
            onOpenVoiceChat={() => {
              setPendingVoiceOpen(true);
              handleNavigate('futureguide');
            }}
            onOpenCampusTab={handleOpenCampusTab}
            onOpenLastArea={() => {
              if (appState.passport.lastViewedAreaId) {
                handleSelectArea(appState.passport.lastViewedAreaId);
              }
            }}
            onEditInterests={() => handleNavigate('onboarding_subjects')}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        )}

        {(currentScreen === 'exploration_results' ||
          currentScreen === 'all_areas') && (
          <ExplorationResultsScreen
            mode={currentScreen === 'all_areas' ? 'all' : 'personalized'}
            profile={appState.profile}
            exploredAreaIds={appState.passport.exploredAreaIds}
            onSelectArea={handleSelectArea}
            onSwitchMode={(mode) =>
              handleNavigate(
                mode === 'all' ? 'all_areas' : 'exploration_results'
              )
            }
            onEditChoices={() => handleNavigate('onboarding_subjects')}
          />
        )}

        {currentScreen === 'area_detail' && (
          <AreaDetailScreen
            areaId={selectedAreaId}
            isExplored={appState.passport.exploredAreaIds.includes(
              selectedAreaId
            )}
            onBack={() =>
              handleNavigate(
                appState.profile.onboardingCompleted
                  ? 'exploration_results'
                  : 'all_areas'
              )
            }
            onSelectArea={handleSelectArea}
            onStartMission={handleSelectMission}
            onSaveQuestion={handleAddQuestion}
            onOpenRoadmap={handleOpenRoadmapForArea}
          />
        )}

        {currentScreen === 'missions_hub' && (
          <MissionsHub
            completedMissions={appState.passport.completedMissions}
            onSelectMission={handleSelectMission}
          />
        )}

        {currentScreen === 'mission_detail' &&
          selectedMissionId === 'stream_day' && (
            <StreamDayGame
              onBackToHub={() => handleNavigate('missions_hub')}
              onTryAnotherMission={handleSelectMission}
              onCompleteMission={handleCompleteMission}
            />
          )}

        {currentScreen === 'mission_detail' &&
          selectedMissionId === 'myth_buster' && (
            <MythBusterGame
              onBackToHub={() => handleNavigate('missions_hub')}
              onTryAnotherMission={handleSelectMission}
              onCompleteMission={handleCompleteMission}
            />
          )}

        {currentScreen === 'mission_detail' &&
          selectedMissionId === 'bridge' && (
            <BridgeMission
              onBackToHub={() => handleNavigate('missions_hub')}
              onTryAnotherMission={handleSelectMission}
              onCompleteMission={handleCompleteMission}
            />
          )}

        {currentScreen === 'mission_detail' &&
          selectedMissionId === 'business' && (
            <BusinessMission
              onBackToHub={() => handleNavigate('missions_hub')}
              onTryAnotherMission={handleSelectMission}
              onCompleteMission={handleCompleteMission}
            />
          )}

        {currentScreen === 'mission_detail' &&
          selectedMissionId === 'evidence' && (
            <EvidenceMission
              onBackToHub={() => handleNavigate('missions_hub')}
              onTryAnotherMission={handleSelectMission}
              onCompleteMission={handleCompleteMission}
            />
          )}

        {currentScreen === 'campus_hub' && (
          <CampusHubScreen
            activeTab={campusTab}
            onChangeTab={setCampusTab}
            onSaveQuestionToPassport={handleAddQuestion}
            onAskAIWithPrompt={handleAskAIWithPrompt}
          />
        )}

        {currentScreen === 'roadmap' && (
          <RoadmapScreen
            profile={appState.profile}
            passport={appState.passport}
            initialRoadmapId={pendingRoadmapId}
            onSelectRoadmap={handleSelectRoadmap}
            onToggleStep={handleToggleRoadmapStep}
            onOpenArea={handleSelectArea}
            onStartMission={handleSelectMission}
            onOpenCampusTab={handleOpenCampusTab}
            onAskAIWithPrompt={handleAskAIWithPrompt}
            onSaveQuestionToPassport={handleAddQuestion}
          />
        )}

        {currentScreen === 'passport' && (
          <CareerPassportScreen
            profile={appState.profile}
            passport={appState.passport}
            onUpdateReflections={handleUpdateReflections}
            onAddQuestion={handleAddQuestion}
            onRemoveQuestion={handleRemoveQuestion}
            onSelectArea={handleSelectArea}
            onSelectMission={handleSelectMission}
            onNavigate={handleNavigate}
            onResetProfile={handleResetProfile}
            onLoadRiyaDemo={handleLoadRiyaDemo}
          />
        )}

        {currentScreen === 'futureguide' && (
          <FutureGuideScreen
            profile={appState.profile}
            passport={appState.passport}
            chatHistory={appState.chatHistory}
            pendingPrompt={pendingAIPrompt}
            openVoiceOnMount={pendingVoiceOpen}
            onConsumeOpenVoice={() => setPendingVoiceOpen(false)}
            onClearPendingPrompt={() => setPendingAIPrompt(null)}
            onAppendMessages={handleAppendMessages}
          />
        )}
      </div>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            FutureQuest AI · Explore before you choose. Always verify official school &amp; college rules with teachers or counsellors.
          </p>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('all_areas')}
              className="hover:text-slate-800 cursor-pointer"
            >
              All 8 Areas
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('roadmap')}
              className="hover:text-slate-800 cursor-pointer"
            >
              Roadmap
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('missions_hub')}
              className="hover:text-slate-800 cursor-pointer"
            >
              Games
            </button>
            <button
              type="button"
              onClick={() => handleOpenCampusTab('seniors')}
              className="hover:text-slate-800 cursor-pointer"
            >
              Senior Stories
            </button>
            <button
              type="button"
              onClick={() => handleOpenCampusTab('colleges')}
              className="hover:text-slate-800 cursor-pointer"
            >
              Colleges
            </button>
            <button
              type="button"
              onClick={() => handleOpenCampusTab('hackathons')}
              className="hover:text-slate-800 cursor-pointer"
            >
              Hackathons
            </button>
            <button
              type="button"
              onClick={() => handleOpenCampusTab('internships')}
              className="hover:text-slate-800 cursor-pointer"
            >
              Internships
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="hover:text-slate-800 cursor-pointer"
            >
              Settings
            </button>
          </div>
        </div>
      </footer>

      <SettingsModal
        open={settingsOpen}
        profile={appState.profile}
        onClose={() => setSettingsOpen(false)}
        onUpdateProfile={updateProfile}
        onEditOnboardingStep={(screen) => handleNavigate(screen)}
        onLoadRiyaDemo={handleLoadRiyaDemo}
        onResetProfile={handleResetProfile}
      />
    </div>
  );
}
