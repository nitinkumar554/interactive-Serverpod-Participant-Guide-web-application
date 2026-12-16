import React from 'react';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { GUIDE_STEPS, IMPORTANT_LINKS } from '../data/guideData';
import { calculateStepProgress } from '../utils/guideLogic';

export interface OverviewSectionProps {
  completedIds: ReadonlySet<string>;
  onSelectStep: (stepId: string) => void;
  onStartGuide: () => void;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  completedIds,
  onSelectStep,
  onStartGuide,
}) => {
  return (
    <div id="overview" className="space-y-8">
      {/* Hero Banner */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-blue-600">
            Hackathon Workbook · Dart &amp; Flutter Full-Stack
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
            Serverpod Participant Guide
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-600">
            Step-by-step guide for participants: how to set up your machine, scaffold your project, run PostgreSQL and Redis locally, generate typed client code, and deploy on Serverpod Cloud.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={onStartGuide}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span>Start Step 01</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <a
            href="http://serverpod.dev/to/hackfusion-quickstart"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span>Read Quickstart</span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Important Links */}
      <section aria-labelledby="important-links-heading" className="space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="important-links-heading"
            className="font-display text-lg font-bold tracking-tight text-slate-900"
          >
            Important Links
          </h2>
          <span className="text-xs text-slate-500">Opens in a new tab</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {IMPORTANT_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-300 hover:bg-blue-50/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                    {link.label}
                  </span>
                  <ExternalLink
                    className="h-4 w-4 text-slate-400 group-hover:text-blue-600 shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  {link.description}
                </p>
              </div>
              <p className="mt-4 break-all font-mono text-[11px] text-slate-500">
                {link.url.replace(/^https?:\/\//, '')}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* 6-Step Roadmap */}
      <section aria-labelledby="roadmap-heading" className="space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="roadmap-heading"
            className="font-display text-lg font-bold tracking-tight text-slate-900"
          >
            Six-Step Roadmap
          </h2>
          <span className="text-xs text-slate-500">Select any step to open its checklist</span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {GUIDE_STEPS.map((step) => {
            const prog = calculateStepProgress(step, completedIds);
            const isDone = prog.completed === prog.total && prog.total > 0;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onSelectStep(step.id)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-slate-300 hover:bg-slate-50/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-blue-600 tabular-nums">
                      Step {step.number}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-xs tabular-nums ${
                        isDone ? 'font-semibold text-emerald-700' : 'text-slate-500'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      ) : null}
                      <span>
                        {prog.completed}/{prog.total}
                      </span>
                    </span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-slate-900 group-hover:text-blue-700">
                    {step.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {step.summary}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 group-hover:text-blue-700">
                  <span>Open step</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
