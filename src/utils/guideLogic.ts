import type { GuideStep } from '../data/guideData';

export const DEFAULT_PROJECT_NAME = 'my_app';

export interface ProjectNameValidation {
  isValid: boolean;
  error: string | null;
  effectiveName: string;
}

const DART_PACKAGE_REGEX = /^[a-z][a-z0-9_]*$/;

export function validateProjectName(raw: string): ProjectNameValidation {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      isValid: false,
      error: 'Enter a Dart package name (for example: my_app).',
      effectiveName: DEFAULT_PROJECT_NAME,
    };
  }
  if (!DART_PACKAGE_REGEX.test(trimmed)) {
    return {
      isValid: false,
      error:
        'Use lowercase letters, numbers, and underscores only, starting with a letter (for example: campus_pulse).',
      effectiveName: DEFAULT_PROJECT_NAME,
    };
  }
  if (trimmed.length > 40) {
    return {
      isValid: false,
      error: 'Keep the project name under 40 characters.',
      effectiveName: DEFAULT_PROJECT_NAME,
    };
  }
  return {
    isValid: true,
    error: null,
    effectiveName: trimmed,
  };
}

export function interpolateProjectText(template: string, projectName: string): string {
  const safeName = validateProjectName(projectName).effectiveName;
  return template.replaceAll('{{project}}', safeName);
}

export interface ProgressSummary {
  completed: number;
  total: number;
  percentage: number;
}

export function calculateStepProgress(
  step: GuideStep,
  completedIds: ReadonlySet<string> | readonly string[],
): ProgressSummary {
  const completedSet = completedIds instanceof Set ? completedIds : new Set(completedIds);
  const total = step.tasks.length;
  const completed = step.tasks.reduce(
    (count, task) => (completedSet.has(task.id) ? count + 1 : count),
    0,
  );
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percentage };
}

export function calculateOverallProgress(
  steps: readonly GuideStep[],
  completedIds: ReadonlySet<string> | readonly string[],
): ProgressSummary {
  const completedSet = completedIds instanceof Set ? completedIds : new Set(completedIds);
  let total = 0;
  let completed = 0;
  for (const step of steps) {
    total += step.tasks.length;
    for (const task of step.tasks) {
      if (completedSet.has(task.id)) {
        completed += 1;
      }
    }
  }
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percentage };
}

export function filterGuideSteps(
  steps: readonly GuideStep[],
  rawQuery: string,
  projectName = DEFAULT_PROJECT_NAME,
): GuideStep[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return [...steps];
  }
  return steps.filter((step) => {
    const titleMatch =
      step.title.toLowerCase().includes(query) ||
      step.summary.toLowerCase().includes(query) ||
      step.number.toLowerCase().includes(query);
    if (titleMatch) return true;

    const taskMatch = step.tasks.some(
      (task) =>
        interpolateProjectText(task.label, projectName).toLowerCase().includes(query) ||
        interpolateProjectText(task.detail, projectName).toLowerCase().includes(query),
    );
    if (taskMatch) return true;

    const cmdMatch = step.commands.some(
      (cmd) =>
        interpolateProjectText(cmd.label, projectName).toLowerCase().includes(query) ||
        interpolateProjectText(cmd.command, projectName).toLowerCase().includes(query),
    );
    return cmdMatch;
  });
}

export function getAllTaskIds(steps: readonly GuideStep[]): string[] {
  return steps.flatMap((step) => step.tasks.map((t) => t.id));
}
