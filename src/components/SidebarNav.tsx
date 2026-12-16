import React, { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import type { GuideStep } from '../data/guideData';
import {
  calculateOverallProgress,
  calculateStepProgress,
  DEFAULT_PROJECT_NAME,
  validateProjectName,
} from '../utils/guideLogic';

export interface SidebarNavProps {
  steps: readonly GuideStep[];
  activeStepId: string;
  onSelectStep: (stepId: string) => void;
  completedIds: ReadonlySet<string>;
  projectNameInput: string;
  onChangeProjectName: (value: string) => void;
  onResetProgress: () => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  steps,
  activeStepId,
  onSelectStep,
  completedIds,
  projectNameInput,
  onChangeProjectName,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const overall = calculateOverallProgress(steps, completedIds);
  const validation = validateProjectName(projectNameInput);

  const handleConfirmReset = () => {
    onResetProgress();
    setConfirmReset(false);
  };

  return (
    <aside aria-label="Guide progress and navigation" className="space-y-6">
      {/* Progress Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-xs font-semibold text-slate-700">
            Hackathon Readiness
          </span>
          <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
            {overall.completed} / {overall.total} ({overall.percentage}%)
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Overall setup completion"
          aria-valuenow={overall.percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
        >
          <div
            className="h-full rounded-full bg-blue-600 transition-[width] duration-200"
            style={{ width: `${overall.percentage}%` }}
          />
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-slate-500">Saved locally</span>
          {overall.completed > 0 ? (
            confirmReset ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="text-xs font-semibold text-red-600 hover:text-red-700 hover:underline whitespace-nowrap"
                >
                  Confirm reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-xs text-slate-500 hover:text-slate-800 whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 whitespace-nowrap"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset progress</span>
              </button>
            )
          ) : null}
        </div>
      </div>

      {/* Project Name Customizer */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <label
            htmlFor="project-name-input"
            className="text-xs font-semibold text-slate-700"
          >
            Your Project Name
          </label>
          {projectNameInput !== DEFAULT_PROJECT_NAME ? (
            <button
              type="button"
              onClick={() => onChangeProjectName(DEFAULT_PROJECT_NAME)}
              className="text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline whitespace-nowrap"
            >
              Use my_app
            </button>
          ) : null}
        </div>
        <input
          id="project-name-input"
          type="text"
          value={projectNameInput}
          onChange={(e) => onChangeProjectName(e.target.value)}
          placeholder="my_app"
          spellCheck={false}
          autoCapitalize="none"
          aria-invalid={!validation.isValid}
          aria-describedby="project-name-hint"
          className={`w-full rounded-lg border px-3 py-2 font-mono text-sm text-slate-900 transition-colors focus:outline-none focus:ring-2 ${
            validation.isValid
              ? 'border-slate-200 bg-slate-50/70 focus:border-blue-600 focus:ring-blue-600/20'
              : 'border-red-400 bg-red-50/40 focus:border-red-600 focus:ring-red-600/20'
          }`}
        />
        <p
          id="project-name-hint"
          className={`text-xs leading-relaxed ${
            validation.isValid ? 'text-slate-500' : 'text-red-600 font-medium'
          }`}
        >
          {validation.isValid
            ? 'Updates every CLI command, folder path, and Dart import.'
            : validation.error}
        </p>
      </div>

      {/* Step Navigation */}
      <nav aria-label="Guide steps" className="rounded-xl border border-slate-200 bg-white p-2">
        <ul className="space-y-0.5">
          <li>
            <button
              type="button"
              onClick={() => onSelectStep('overview')}
              aria-current={activeStepId === 'overview' ? 'page' : undefined}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                activeStepId === 'overview'
                  ? 'bg-blue-50 text-blue-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className="truncate">Overview &amp; Links</span>
            </button>
          </li>

          {steps.map((step) => {
            const stepProg = calculateStepProgress(step, completedIds);
            const isDone = stepProg.completed === stepProg.total && stepProg.total > 0;
            const isActive = activeStepId === step.id;

            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => onSelectStep(step.id)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isActive ? 'text-blue-600' : 'text-slate-400'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="truncate">{step.shortTitle}</span>
                  </span>

                  <span className="flex items-center gap-1.5 shrink-0">
                    {isDone ? (
                      <CheckCircle2
                        className="h-4 w-4 text-emerald-600"
                        aria-label="Completed"
                      />
                    ) : (
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {stepProg.completed}/{stepProg.total}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};
