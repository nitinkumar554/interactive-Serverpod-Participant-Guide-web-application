import test from 'node:test';
import assert from 'node:assert/strict';
import { GUIDE_STEPS } from '../data/guideData';
import {
  calculateOverallProgress,
  calculateStepProgress,
  DEFAULT_PROJECT_NAME,
  filterGuideSteps,
  interpolateProjectText,
  validateProjectName,
} from './guideLogic';

test('validateProjectName accepts valid Dart snake_case names', () => {
  const result = validateProjectName('campus_pulse_2');
  assert.equal(result.isValid, true);
  assert.equal(result.error, null);
  assert.equal(result.effectiveName, 'campus_pulse_2');
});

test('validateProjectName rejects hyphens, uppercase, and empty input while falling back safely', () => {
  const hyphenated = validateProjectName('Campus-App');
  assert.equal(hyphenated.isValid, false);
  assert.ok(hyphenated.error);
  assert.equal(hyphenated.effectiveName, DEFAULT_PROJECT_NAME);

  const empty = validateProjectName('   ');
  assert.equal(empty.isValid, false);
  assert.equal(empty.effectiveName, DEFAULT_PROJECT_NAME);
});

test('interpolateProjectText replaces all placeholders with valid project name', () => {
  const out = interpolateProjectText(
    'cd {{project}}_server && serverpod create {{project}}',
    'hack_fusion',
  );
  assert.equal(out, 'cd hack_fusion_server && serverpod create hack_fusion');

  const fallback = interpolateProjectText('cd {{project}}_flutter', 'Bad Name!');
  assert.equal(fallback, 'cd my_app_flutter');
});

test('progress calculations compute step and overall completion accurately', () => {
  const step1 = GUIDE_STEPS[0];
  const step1Progress = calculateStepProgress(step1, [step1.tasks[0].id, step1.tasks[1].id]);
  assert.equal(step1Progress.completed, 2);
  assert.equal(step1Progress.total, step1.tasks.length);
  assert.equal(
    step1Progress.percentage,
    Math.round((2 / step1.tasks.length) * 100),
  );

  const allIds = GUIDE_STEPS.flatMap((s) => s.tasks.map((t) => t.id));
  const fullProgress = calculateOverallProgress(GUIDE_STEPS, allIds);
  assert.equal(fullProgress.completed, fullProgress.total);
  assert.equal(fullProgress.percentage, 100);
});

test('filterGuideSteps matches commands, tasks, and custom project names', () => {
  const dockerSteps = filterGuideSteps(GUIDE_STEPS, 'docker');
  assert.deepEqual(
    dockerSteps.map((s) => s.id),
    ['step-1', 'step-4'],
  );

  const generateSteps = filterGuideSteps(GUIDE_STEPS, 'serverpod generate');
  assert.deepEqual(
    generateSteps.map((s) => s.id),
    ['step-5'],
  );

  const customProjectSteps = filterGuideSteps(GUIDE_STEPS, 'campus_pulse_server', 'campus_pulse');
  assert.ok(customProjectSteps.some((s) => s.id === 'step-3'));
  assert.ok(customProjectSteps.some((s) => s.id === 'step-4'));
});
