import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS, TOTAL_QUESTIONS } from './questions';
import type { OptionLetter } from '../types/exam';

test('total question count and distribution strictly match 18-5-12-5', () => {
  assert.equal(ALL_QUESTIONS.length, TOTAL_QUESTIONS);
  assert.equal(ALL_QUESTIONS.length, 40);

  const counts = ALL_QUESTIONS.reduce<Record<string, number>>((acc, q) => {
    acc[q.topic] = (acc[q.topic] ?? 0) + 1;
    return acc;
  }, {});

  assert.equal(counts['Lingkaran'], 18);
  assert.equal(counts['Elips'], 5);
  assert.equal(counts['Limit Fungsi Aljabar'], 12);
  assert.equal(counts['Limit Fungsi Trigonometri'], 5);
});

test('all 40 questions have sequential IDs, unique prompts, 5 options, and full explanations', () => {
  const seenPrompts = new Set<string>();
  const letters: OptionLetter[] = ['A', 'B', 'C', 'D', 'E'];

  ALL_QUESTIONS.forEach((q, idx) => {
    assert.equal(q.id, idx + 1, `Question index ${idx} must have id ${idx + 1}`);
    assert.ok(q.prompt.trim().length > 10, `Q${q.id} prompt too short`);
    const fullText = `${q.stimulus ?? ''} || ${q.prompt}`;
    assert.ok(!seenPrompts.has(fullText), `Duplicate question found on Q${q.id}`);
    seenPrompts.add(fullText);

    for (const l of letters) {
      assert.ok(q.options[l] && q.options[l].trim().length > 0, `Q${q.id} missing option ${l}`);
    }
    assert.ok(letters.includes(q.correctOption), `Q${q.id} invalid correctOption`);

    // Ensure options within each question are distinct
    const optionValues = letters.map((l) => q.options[l]);
    assert.equal(new Set(optionValues).size, 5, `Q${q.id} has duplicate option values`);

    // Explanation rigor checks
    const exp = q.explanation;
    assert.ok(exp.konsep.trim().length > 10, `Q${q.id} missing konsep`);
    assert.ok(exp.landasanTeori.trim().length > 30, `Q${q.id} missing landasanTeori`);
    assert.ok(exp.rumusPenting.length >= 1, `Q${q.id} missing rumusPenting`);
    assert.ok(exp.langkah.length >= 4, `Q${q.id} must have >= 4 detailed langkah`);
    assert.ok(exp.pemeriksaan.trim().length > 20, `Q${q.id} missing pemeriksaan`);
    assert.ok(
      exp.kesimpulan.includes(`Opsi ${q.correctOption}`),
      `Q${q.id} kesimpulan must confirm Opsi ${q.correctOption}`
    );
    assert.ok(exp.ingatRumus.formula.trim().length > 3, `Q${q.id} missing ingatRumus formula`);
    assert.ok(exp.ingatRumus.catatan.trim().length > 10, `Q${q.id} missing ingatRumus catatan`);
  });
});

test('mathematical verification of Lingkaran, Elips, and Limit answers', () => {
  // Q1: 2x-y=5 & x+y=4 => (3,1), r=5 => x^2+y^2-6x-2y-15=0
  const q1 = (x: number, y: number) => x * x + y * y - 6 * x - 2 * y - 15;
  assert.equal(q1(3 + 5, 1), 0);
  assert.equal(q1(3, 1 + 5), 0);

  // Q2: center (-2,3), r=4 => x^2+y^2+4x-6y-3=0
  const q2 = (x: number, y: number) => x * x + y * y + 4 * x - 6 * y - 3;
  assert.equal(q2(-2 + 4, 3), 0);

  // Q3: center (4,-2) through (1,2) => r^2=25 => x^2+y^2-8x+4y-5=0
  const q3 = (x: number, y: number) => x * x + y * y - 8 * x + 4 * y - 5;
  assert.equal(q3(1, 2), 0);

  // Q5: diameter (-3,5) and (5,-1) => x^2+y^2-2x-4y-20=0
  const q5 = (x: number, y: number) => x * x + y * y - 2 * x - 4 * y - 20;
  assert.equal(q5(-3, 5), 0);
  assert.equal(q5(5, -1), 0);

  // Q7: passes through (-2,4), (6,4), (2,-4) => x^2+y^2-4x-2y-20=0
  const q7 = (x: number, y: number) => x * x + y * y - 4 * x - 2 * y - 20;
  assert.equal(q7(-2, 4), 0);
  assert.equal(q7(6, 4), 0);
  assert.equal(q7(2, -4), 0);

  // Q17: chord on y-axis of x^2+y^2-6x-4y-12=0 => y^2-4y-12=0 => roots 6, -2 => length 8
  const chordRoots = [6, -2];
  for (const y of chordRoots) {
    assert.equal(y * y - 4 * y - 12, 0);
  }
  assert.equal(Math.abs(chordRoots[0] - chordRoots[1]), 8);

  // Q22: ellipse through (-2,2), (8,2), (3,6) => 16x^2+25y^2-96x-100y-156=0
  const q22 = (x: number, y: number) => 16 * x * x + 25 * y * y - 96 * x - 100 * y - 156;
  assert.equal(q22(-2, 2), 0);
  assert.equal(q22(8, 2), 0);
  assert.equal(q22(3, 6), 0);

  // Q24: lim x->2 (x^3-8)/(x^2+x-6) = 12/5 = 2.4
  const x24 = 2.0001;
  const val24 = (x24 ** 3 - 8) / (x24 ** 2 + x24 - 6);
  assert.ok(Math.abs(val24 - 12 / 5) < 1e-3);

  // Q27: lim x->1 (3/(1-x^3) - 1/(1-x)) = 1
  const x27 = 1.0001;
  const val27 = 3 / (1 - x27 ** 3) - 1 / (1 - x27);
  assert.ok(Math.abs(val27 - 1) < 1e-3);

  // Q29: lim x->inf ((2x^2+3x-1)/(x+2) - (2x^2-x+4)/(x-1)) = -2
  const x29 = 1e5;
  const val29 =
    (2 * x29 * x29 + 3 * x29 - 1) / (x29 + 2) - (2 * x29 * x29 - x29 + 4) / (x29 - 1);
  assert.ok(Math.abs(val29 - -2) < 1e-3);

  // Q35: lim x->inf (sqrt(16x^2+10x-3) - 4x + 5) = 25/4 = 6.25
  const x35 = 1e5;
  const val35 = Math.sqrt(16 * x35 * x35 + 10 * x35 - 3) - 4 * x35 + 5;
  assert.ok(Math.abs(val35 - 25 / 4) < 1e-3);

  // Q36: lim x->0 (2x^2 + x sin 4x)/(3x sin 2x) = 1
  const x36 = 1e-4;
  const val36 = (2 * x36 * x36 + x36 * Math.sin(4 * x36)) / (3 * x36 * Math.sin(2 * x36));
  assert.ok(Math.abs(val36 - 1) < 1e-4);

  // Q37: lim x->0 (tan^2 4x - 2x tan 4x)/(x tan 2x) = 4
  const x37 = 1e-4;
  const val37 = (Math.tan(4 * x37) ** 2 - 2 * x37 * Math.tan(4 * x37)) / (x37 * Math.tan(2 * x37));
  assert.ok(Math.abs(val37 - 4) < 1e-4);

  // Q39: lim x->0 (sin4x cos3x + tan2x cos^2 5x)/(3x cos2x) = 2
  const x39 = 1e-4;
  const val39 =
    (Math.sin(4 * x39) * Math.cos(3 * x39) + Math.tan(2 * x39) * Math.cos(5 * x39) ** 2) /
    (3 * x39 * Math.cos(2 * x39));
  assert.ok(Math.abs(val39 - 2) < 1e-4);

  // Q40: lim x->0 (1 - cos 6x)/(sin 3x tan 2x) = 3
  const x40 = 1e-4;
  const val40 = (1 - Math.cos(6 * x40)) / (Math.sin(3 * x40) * Math.tan(2 * x40));
  assert.ok(Math.abs(val40 - 3) < 1e-4);
});
