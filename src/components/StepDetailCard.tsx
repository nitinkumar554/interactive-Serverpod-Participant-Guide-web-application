import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import type { GuideStep } from '../data/guideData';
import { calculateStepProgress, interpolateProjectText } from '../utils/guideLogic';
import { CommandBlock } from './CommandBlock';
import { StepInteractiveExtras } from './StepInteractiveExtras';

export interface StepDetailCardProps {
  step: GuideStep;
  projectName: string;
  completedIds: ReadonlySet<string>;
  onToggleTask: (taskId: string) => void;
  onToggleAllInStep: (step: GuideStep) => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  onPrevStep?: () => void;
  onNextStep?: () => void;
  showPagination?: boolean;
}

const PHASE_LABELS: Record<GuideStep['phase'], string> = {
  setup: 'Environment & Setup',
  build: 'Local Development',
  deploy: 'Cloud Deployment',
};

export const StepDetailCard: React.FC<StepDetailCardProps> = ({
  step,
  projectName,
  completedIds,
  onToggleTask,
  onToggleAllInStep,
  hasPrev = false,
  hasNext = false,
  onPrevStep,
  onNextStep,
  showPagination = true,
}) => {
  const progress = calculateStepProgress(step, completedIds);
  const allComplete = progress.completed === progress.total && progress.total > 0;

  return (
    <article
      id={step.id}
      aria-labelledby={`${step.id}-heading`}
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-mono font-semibold text-blue-600 tabular-nums">
              Step {step.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{PHASE_LABELS[step.phase]}</span>
            <span aria-hidden="true">·</span>
            <span
              className={`tabular-nums inline-flex items-center gap-1 ${
                allComplete ? 'font-semibold text-emerald-700' : 'text-slate-600'
              }`}
            >
              {allComplete ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              ) : null}
              <span>
                {progress.completed} / {progress.total} completed
              </span>
            </span>
          </div>
          <h2
            id={`${step.id}-heading`}
            className="font-display text-2xl font-bold tracking-tight text-slate-900"
          >
            {step.title}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
            {step.summary}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleAllInStep(step)}
          className="self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          {allComplete ? 'Clear step checks' : 'Mark step complete'}
        </button>
      </div>

      <section aria-label={`Step ${step.number} checklist`} className="space-y-2">
        <h3 className="text-xs font-semibold tracking-wide text-slate-500">
          Action Checklist
        </h3>
        <ul className="divide-y divide-slate-200/80 border-y border-slate-200/80">
          {step.tasks.map((task) => {
            const checked = completedIds.has(task.id);
            const labelText = interpolateProjectText(task.label, projectName);
            const detailText = interpolateProjectText(task.detail, projectName);

            return (
              <li key={task.id} className="py-3 first:pt-2.5 last:pb-2.5">
                <div className="flex items-start gap-3">
                  <input
                    id={task.id}
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleTask(task.id)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 accent-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer shrink-0"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <label
                      htmlFor={task.id}
                      className={`block cursor-pointer text-sm font-medium leading-snug transition-colors ${
                        checked ? 'text-slate-400 line-through' : 'text-slate-900'
                      }`}
                    >
                      {labelText}
                    </label>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {detailText}
                    </p>
                    {task.link ? (
                      <div className="pt-0.5">
                        <a
                          href={task.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                        >
                          <span>{task.link.text}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {step.commands.length > 0 ? (
        <section aria-label={`Step ${step.number} commands`} className="space-y-4">
          <h3 className="text-xs font-semibold tracking-wide text-slate-500">
            Terminal Commands
          </h3>
          <div className="space-y-4">
            {step.commands.map((cmd) => (
              <CommandBlock
                key={cmd.id}
                label={interpolateProjectText(cmd.label, projectName)}
                command={interpolateProjectText(cmd.command, projectName)}
                terminalLabel={
                  cmd.terminalLabel
                    ? interpolateProjectText(cmd.terminalLabel, projectName)
                    : 'Terminal'
                }
                note={cmd.note ? interpolateProjectText(cmd.note, projectName) : undefined}
              />
            ))}
          </div>
        </section>
      ) : null}

      <StepInteractiveExtras stepId={step.id} projectName={projectName} />

      {showPagination ? (
        <div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-5">
          {hasPrev && onPrevStep ? (
            <button
              type="button"
              onClick={onPrevStep}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous step</span>
            </button>
          ) : (
            <span />
          )}

          {hasNext && onNextStep ? (
            <button
              type="button"
              onClick={onNextStep}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <span>Next step</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      ) : null}
    </article>
  );
};
