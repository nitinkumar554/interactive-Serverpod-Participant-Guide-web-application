import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import { CommandBlock } from './components/CommandBlock';
import { OverviewSection } from './components/OverviewSection';
import { SidebarNav } from './components/SidebarNav';
import { StepDetailCard } from './components/StepDetailCard';
import { TopBar } from './components/TopBar';
import { GUIDE_STEPS, type GuideStep } from './data/guideData';
import {
  calculateOverallProgress,
  DEFAULT_PROJECT_NAME,
  filterGuideSteps,
  getAllTaskIds,
  validateProjectName,
} from './utils/guideLogic';

const STORAGE_COMPLETED_KEY = 'serverpod_guide_completed_tasks_v1';
const STORAGE_PROJECT_KEY = 'serverpod_guide_project_name_v1';
const STORAGE_ACTIVE_STEP_KEY = 'serverpod_guide_active_step_v1';

type ViewMode = 'focused' | 'all';

function loadCompletedTasks(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_COMPLETED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(getAllTaskIds(GUIDE_STEPS));
    return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
  } catch {
    return [];
  }
}

function loadProjectName(): string {
  try {
    const raw = window.localStorage.getItem(STORAGE_PROJECT_KEY);
    return raw && raw.trim() ? raw : DEFAULT_PROJECT_NAME;
  } catch {
    return DEFAULT_PROJECT_NAME;
  }
}

function loadActiveStep(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramStep = params.get('step');
    if (paramStep && (paramStep === 'overview' || GUIDE_STEPS.some((s) => s.id === paramStep))) {
      return paramStep;
    }
    const raw = window.localStorage.getItem(STORAGE_ACTIVE_STEP_KEY);
    if (raw && (raw === 'overview' || GUIDE_STEPS.some((s) => s.id === raw))) {
      return raw;
    }
    return 'overview';
  } catch {
    return 'overview';
  }
}

export default function App() {
  const [completedList, setCompletedList] = useState<string[]>(loadCompletedTasks);
  const [projectNameInput, setProjectNameInput] = useState<string>(loadProjectName);
  const [activeStepId, setActiveStepId] = useState<string>(loadActiveStep);
  const [viewMode, setViewMode] = useState<ViewMode>('focused');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileToolsOpen, setMobileToolsOpen] = useState<boolean>(false);

  const completedSet = useMemo(() => new Set(completedList), [completedList]);
  const overallProgress = useMemo(
    () => calculateOverallProgress(GUIDE_STEPS, completedSet),
    [completedSet],
  );
  const projectValidation = useMemo(
    () => validateProjectName(projectNameInput),
    [projectNameInput],
  );
  const effectiveProjectName = projectValidation.effectiveName;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(completedList));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedList]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROJECT_KEY, projectNameInput);
    } catch {
      // Ignore storage quota errors
    }
  }, [projectNameInput]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ACTIVE_STEP_KEY, activeStepId);
    } catch {
      // Ignore storage quota errors
    }
  }, [activeStepId]);

  const filteredSteps = useMemo(
    () => filterGuideSteps(GUIDE_STEPS, searchQuery, effectiveProjectName),
    [searchQuery, effectiveProjectName],
  );

  const isSearching = searchQuery.trim().length > 0;

  const handleToggleTask = (taskId: string) => {
    setCompletedList((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId],
    );
  };

  const handleToggleAllInStep = (step: GuideStep) => {
    const stepTaskIds = step.tasks.map((t) => t.id);
    const allDone = stepTaskIds.every((id) => completedSet.has(id));
    setCompletedList((prev) => {
      if (allDone) {
        const removeSet = new Set(stepTaskIds);
        return prev.filter((id) => !removeSet.has(id));
      }
      const next = new Set(prev);
      for (const id of stepTaskIds) {
        next.add(id);
      }
      return Array.from(next);
    });
  };

  const handleResetProgress = () => {
    setCompletedList([]);
  };

  const handleSelectStep = (targetId: string) => {
    setSearchQuery('');
    setActiveStepId(targetId);
    if (viewMode === 'all' && targetId !== 'overview') {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeStepIndex = GUIDE_STEPS.findIndex((s) => s.id === activeStepId);
  const activeStep = activeStepIndex >= 0 ? GUIDE_STEPS[activeStepIndex] : null;

  const topNavActive = useMemo(() => {
    if (activeStepId === 'overview') return 'overview';
    if (activeStepId === 'step-1' || activeStepId === 'step-2' || activeStepId === 'step-3') {
      return 'step-1';
    }
    if (activeStepId === 'step-4') return 'step-4';
    if (activeStepId === 'step-5') return 'step-5';
    return 'step-6';
  }, [activeStepId]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <TopBar activeNav={topNavActive} onSelectSection={handleSelectStep} />

      <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
        {/* Compact Mobile Controls (< lg) so primary content remains above the fold */}
        <div className="mb-5 space-y-3 lg:hidden">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2.5">
            <label htmlFor="mobile-step-select" className="sr-only">
              Jump to guide section
            </label>
            <select
              id="mobile-step-select"
              value={activeStepId}
              onChange={(e) => handleSelectStep(e.target.value)}
              className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
            >
              <option value="overview">Overview &amp; Links</option>
              {GUIDE_STEPS.map((step) => (
                <option key={step.id} value={step.id}>
                  {step.number}. {step.shortTitle}
                </option>
              ))}
            </select>

            <button
              type="button"
              aria-expanded={mobileToolsOpen}
              onClick={() => setMobileToolsOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <span className="font-mono tabular-nums">
                {overallProgress.completed}/{overallProgress.total}
              </span>
              <span>Project</span>
              {mobileToolsOpen ? (
                <ChevronUp className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              )}
            </button>
          </div>

          {mobileToolsOpen ? (
            <SidebarNav
              steps={GUIDE_STEPS}
              activeStepId={activeStepId}
              onSelectStep={(id) => {
                handleSelectStep(id);
                setMobileToolsOpen(false);
              }}
              completedIds={completedSet}
              projectNameInput={projectNameInput}
              onChangeProjectName={setProjectNameInput}
              onResetProgress={handleResetProgress}
            />
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
          {/* Left Navigation & Controls Sidebar (Desktop) */}
          <div className="hidden lg:block lg:sticky lg:top-20">
            <SidebarNav
              steps={GUIDE_STEPS}
              activeStepId={activeStepId}
              onSelectStep={handleSelectStep}
              completedIds={completedSet}
              projectNameInput={projectNameInput}
              onChangeProjectName={setProjectNameInput}
              onResetProgress={handleResetProgress}
            />
          </div>

          {/* Main Workspace Content */}
          <main className="min-w-0 space-y-6">
            {/* Workspace Toolbar: Search & View Mode */}
            <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <label htmlFor="guide-search" className="sr-only">
                  Filter steps, tasks, or commands
                </label>
                <input
                  id="guide-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter steps or commands..."
                  className="w-full rounded-lg border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-8 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear filter"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>

              <div
                role="group"
                aria-label="Guide view mode"
                className="flex items-center gap-1 self-start rounded-lg bg-slate-100 p-1 sm:self-auto shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('focused')}
                  aria-pressed={viewMode === 'focused'}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    viewMode === 'focused'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Focused step
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('all')}
                  aria-pressed={viewMode === 'all'}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    viewMode === 'all'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Full guide
                </button>
              </div>
            </div>

            {/* Active View Content */}
            {isSearching ? (
              <div className="space-y-6">
                <div className="flex items-baseline justify-between gap-4 px-1">
                  <p className="text-sm text-slate-600">
                    Showing{' '}
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {filteredSteps.length}
                    </span>{' '}
                    matching {filteredSteps.length === 1 ? 'step' : 'steps'} for{' '}
                    <span className="font-mono text-xs font-semibold text-slate-900">
                      {searchQuery.trim()}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline whitespace-nowrap"
                  >
                    Clear filter
                  </button>
                </div>

                {filteredSteps.length > 0 ? (
                  filteredSteps.map((step) => (
                    <StepDetailCard
                      key={step.id}
                      step={step}
                      projectName={effectiveProjectName}
                      completedIds={completedSet}
                      onToggleTask={handleToggleTask}
                      onToggleAllInStep={handleToggleAllInStep}
                      showPagination={false}
                    />
                  ))
                ) : (
                  <div className="rounded-xl border border-slate-200 bg-white p-8 text-center space-y-3">
                    <p className="font-display text-base font-semibold text-slate-900">
                      No guide steps match "{searchQuery.trim()}"
                    </p>
                    <p className="text-sm text-slate-600">
                      Try searching for <code className="font-mono text-xs">flutter</code>,{' '}
                      <code className="font-mono text-xs">docker</code>,{' '}
                      <code className="font-mono text-xs">generate</code>, or{' '}
                      <code className="font-mono text-xs">cloud</code>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      Reset filter
                    </button>
                  </div>
                )}
              </div>
            ) : viewMode === 'all' ? (
              <div className="space-y-8">
                <OverviewSection
                  completedIds={completedSet}
                  onSelectStep={handleSelectStep}
                  onStartGuide={() => handleSelectStep('step-1')}
                />
                {GUIDE_STEPS.map((step) => (
                  <StepDetailCard
                    key={step.id}
                    step={step}
                    projectName={effectiveProjectName}
                    completedIds={completedSet}
                    onToggleTask={handleToggleTask}
                    onToggleAllInStep={handleToggleAllInStep}
                    showPagination={false}
                  />
                ))}
              </div>
            ) : activeStep ? (
              <StepDetailCard
                step={activeStep}
                projectName={effectiveProjectName}
                completedIds={completedSet}
                onToggleTask={handleToggleTask}
                onToggleAllInStep={handleToggleAllInStep}
                showPagination={true}
                hasPrev={activeStepIndex > 0}
                hasNext={activeStepIndex < GUIDE_STEPS.length - 1}
                onPrevStep={() => {
                  if (activeStepIndex > 0) {
                    handleSelectStep(GUIDE_STEPS[activeStepIndex - 1].id);
                  }
                }}
                onNextStep={() => {
                  if (activeStepIndex < GUIDE_STEPS.length - 1) {
                    handleSelectStep(GUIDE_STEPS[activeStepIndex + 1].id);
                  }
                }}
              />
            ) : (
              <div className="space-y-8">
                <OverviewSection
                  completedIds={completedSet}
                  onSelectStep={handleSelectStep}
                  onStartGuide={() => handleSelectStep('step-1')}
                />

                {/* Quick Command Reference Strip on Overview */}
                <section
                  aria-labelledby="quick-commands-heading"
                  className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2
                      id="quick-commands-heading"
                      className="font-display text-base font-bold text-slate-900"
                    >
                      Quick CLI Cheat Sheet
                    </h2>
                    <span className="font-mono text-xs text-slate-500">
                      Project: {effectiveProjectName}
                    </span>
                  </div>
                  <CommandBlock
                    label="Full setup-to-local-run sequence"
                    terminalLabel="Serverpod Workflow"
                    command={`dart pub global activate serverpod_cli\nserverpod create ${effectiveProjectName}\ncd ${effectiveProjectName}_server\ndocker compose up --build --detach\ndart bin/main.dart --apply-migrations`}
                  />
                </section>
              </div>
            )}
          </main>
        </div>
      </div>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Serverpod Participant Guide · Happy hacking!</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="http://serverpod.dev/to/hackfusion-console"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 hover:underline"
            >
              Serverpod Cloud Console
            </a>
            <a
              href="http://serverpod.dev/to/hackfusion-quickstart"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 hover:underline"
            >
              Quickstart Guide
            </a>
            <a
              href="https://docs.flutter.dev/get-started/install"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 hover:underline"
            >
              Flutter Install
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
