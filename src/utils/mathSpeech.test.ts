import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS } from '../data/questions';
import {
  buildExplanationNarrationScript,
  buildQuestionNarrationScript,
  mathToSpeechText,
  splitSpeechIntoChunks,
} from './mathSpeech';

test('mathToSpeechText converts LaTeX math to clean Indonesian speech without raw commands', () => {
  const input =
    'Nilai dari $\\displaystyle\\lim_{x \\to 0} \\frac{\\sin 4x + \\tan 2x}{\\sqrt{9x^2 + 1}}$ adalah $\\dots$';
  const spoken = mathToSpeechText(input);

  assert.ok(!spoken.includes('\\'));
  assert.ok(!spoken.includes('$'));
  assert.ok(spoken.includes('limit x mendekati 0'));
  assert.ok(spoken.includes('sinus'));
  assert.ok(spoken.includes('tangen'));
  assert.ok(spoken.includes('per'));
  assert.ok(spoken.includes('akar kuadrat dari'));
});

test('all 40 question and explanation narration scripts contain zero raw LaTeX tokens', () => {
  for (const q of ALL_QUESTIONS) {
    const qScript = buildQuestionNarrationScript(q);
    const eScript = buildExplanationNarrationScript(q);

    for (const [label, script] of [
      ['question', qScript],
      ['explanation', eScript],
    ] as const) {
      assert.ok(!script.includes('$'), `Q${q.id} ${label} script contains $: ${script}`);
      assert.ok(!script.includes('\\'), `Q${q.id} ${label} script contains \\: ${script}`);
      assert.ok(!script.includes('{'), `Q${q.id} ${label} script contains {: ${script}`);
      assert.ok(!script.includes('}'), `Q${q.id} ${label} script contains }: ${script}`);
    }

    const chunks = splitSpeechIntoChunks(eScript, 200);
    assert.ok(chunks.length >= 2, `Q${q.id} explanation should split into multiple chunks`);
    for (const c of chunks) {
      assert.ok(c.length <= 210, `Chunk too long (${c.length}): ${c}`);
    }
  }
});
