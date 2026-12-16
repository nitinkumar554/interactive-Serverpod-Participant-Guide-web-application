import React, { useState } from 'react';
import { ChevronDown, ChevronRight, FolderTree, ExternalLink, Layers, ArrowRight } from 'lucide-react';
import { BUILD_CODE_EXAMPLES, PROJECT_FOLDERS } from '../data/guideData';
import { interpolateProjectText } from '../utils/guideLogic';
import { CommandBlock } from './CommandBlock';

export interface StepInteractiveExtrasProps {
  stepId: string;
  projectName: string;
}

export const StepInteractiveExtras: React.FC<StepInteractiveExtrasProps> = ({
  stepId,
  projectName,
}) => {
  const [pathTipOpen, setPathTipOpen] = useState(false);
  const [selectedFolderSuffix, setSelectedFolderSuffix] = useState<string>(
    PROJECT_FOLDERS[0].suffix,
  );
  const [selectedCodeTab, setSelectedCodeTab] = useState<'model' | 'endpoint' | 'client'>('model');

  if (stepId === 'step-2') {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <button
          type="button"
          aria-expanded={pathTipOpen}
          onClick={() => setPathTipOpen((prev) => !prev)}
          className="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded"
        >
          <span>Command not found? View PATH setup details</span>
          {pathTipOpen ? (
            <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
          )}
        </button>

        {pathTipOpen ? (
          <div className="mt-3 space-y-3 border-t border-slate-200 pt-3 text-sm text-slate-600">
            <p>
              If <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-xs text-slate-900">serverpod version</code> returns command not found, add the Dart global pub-cache bin directory to your shell <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-xs text-slate-900">PATH</code> and restart your terminal.
            </p>
            <CommandBlock
              label="macOS / Linux shell PATH export (zsh or bash)"
              command={'export PATH="$PATH:$HOME/.pub-cache/bin"'}
              terminalLabel="Shell Profile"
              note="On Windows, add %LOCALAPPDATA%\\Pub\\Cache\\bin to your User Environment Variables."
            />
            <a
              href="http://serverpod.dev/to/hackfusion-quickstart"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              <span>Read full PATH guide in Quickstart</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        ) : null}
      </div>
    );
  }

  if (stepId === 'step-3') {
    const activeFolder =
      PROJECT_FOLDERS.find((f) => f.suffix === selectedFolderSuffix) ?? PROJECT_FOLDERS[0];
    const fullFolderName = `${projectName}${activeFolder.suffix}`;

    return (
      <div className="space-y-4 border-t border-slate-200 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FolderTree className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-slate-900">
              Generated Workspace Explorer
            </h3>
          </div>
          <span className="text-xs text-slate-500">
            Select a folder to inspect its role
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Generated project folders"
          className="grid grid-cols-1 gap-2 sm:grid-cols-3"
        >
          {PROJECT_FOLDERS.map((folder) => {
            const folderTitle = `${projectName}${folder.suffix}`;
            const isSelected = folder.suffix === activeFolder.suffix;
            return (
              <button
                key={folder.suffix}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedFolderSuffix(folder.suffix)}
                className={`flex flex-col items-start rounded-lg border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/70 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span className="font-mono text-xs font-semibold text-slate-900 truncate max-w-full">
                  {folderTitle}/
                </span>
                <span className="mt-0.5 text-xs text-slate-500 truncate max-w-full">
                  {folder.editMode}
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-sm font-semibold text-slate-900">
              {fullFolderName}/
            </p>
            <p className="text-xs font-medium text-slate-600">
              {activeFolder.role} · {activeFolder.editMode}
            </p>
          </div>
          <p className="text-sm text-slate-600">{activeFolder.summary}</p>
          <div className="divide-y divide-slate-200 border-t border-slate-200">
            {activeFolder.keyPaths.map((kp) => (
              <div
                key={kp.path}
                className="flex flex-col gap-1 py-2 text-xs sm:flex-row sm:items-center sm:justify-between"
              >
                <code className="font-mono font-medium text-slate-800">{kp.path}</code>
                <span className="text-slate-600">
                  {interpolateProjectText(kp.purpose, projectName)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (stepId === 'step-4') {
    return (
      <div className="space-y-3 border-t border-slate-200 pt-5">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-blue-600" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-slate-900">
            Local Startup Sequence
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <p className="text-xs font-semibold text-slate-500 tabular-nums">1. Containers</p>
            <p className="text-sm font-semibold text-slate-900">PostgreSQL &amp; Redis</p>
            <p className="text-xs text-slate-600">
              Started in detached mode via Docker Compose inside <code className="font-mono">{projectName}_server</code>.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <p className="text-xs font-semibold text-slate-500 tabular-nums">2. Terminal 1</p>
            <p className="text-sm font-semibold text-slate-900">Serverpod Dart Server</p>
            <p className="text-xs text-slate-600">
              Applies migrations and listens for client requests on localhost.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <p className="text-xs font-semibold text-slate-500 tabular-nums">3. Terminal 2</p>
            <p className="text-sm font-semibold text-slate-900">Flutter Client App</p>
            <p className="text-xs text-slate-600">
              Runs inside <code className="font-mono">{projectName}_flutter</code> and connects to your local server.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (stepId === 'step-5') {
    const activeTab =
      BUILD_CODE_EXAMPLES.find((tab) => tab.id === selectedCodeTab) ?? BUILD_CODE_EXAMPLES[0];
    const resolvedPath = interpolateProjectText(activeTab.filePathTemplate, projectName);
    const resolvedCode = interpolateProjectText(activeTab.codeTemplate, projectName);

    return (
      <div className="space-y-4 border-t border-slate-200 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Code Generation Workflow Preview
            </h3>
            <p className="text-xs text-slate-500">
              Model in YAML <ArrowRight className="inline h-3 w-3 mx-0.5" aria-hidden="true" /> Endpoint in Dart <ArrowRight className="inline h-3 w-3 mx-0.5" aria-hidden="true" /> Generate Client
            </p>
          </div>
          <div
            role="tablist"
            aria-label="Serverpod workflow code examples"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {BUILD_CODE_EXAMPLES.map((tab) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCodeTab(tab.id)}
                  className={`rounded-md px-2.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isSelected
                      ? 'bg-white font-semibold text-blue-700 shadow-xs ring-1 ring-slate-200/80'
                      : 'font-medium text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-sm text-slate-600">{activeTab.description}</p>

        <CommandBlock
          label={resolvedPath}
          command={resolvedCode}
          terminalLabel={activeTab.language}
        />
      </div>
    );
  }

  return null;
};
