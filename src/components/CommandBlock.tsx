import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

export interface CommandBlockProps {
  label: string;
  command: string;
  terminalLabel?: string;
  note?: string;
}

async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const CommandBlock: React.FC<CommandBlockProps> = ({
  label,
  command,
  terminalLabel = 'Terminal',
  note,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(command);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-sm font-medium text-slate-800">{label}</p>
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 text-slate-100">
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/60 px-4 py-2">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Terminal className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="font-mono">{terminalLabel}</span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy command: ${label}`}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
        <pre className="overflow-x-auto px-4 py-3.5 text-[13px] leading-relaxed font-mono text-slate-100">
          <code>{command}</code>
        </pre>
      </div>
      {note ? <p className="text-xs text-slate-500">{note}</p> : null}
    </div>
  );
};
