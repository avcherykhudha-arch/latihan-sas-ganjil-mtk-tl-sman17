import type { OptionLetter, QuestionItem } from '../types/exam';

function findMatchingBrace(str: string, openIndex: number): number {
  let depth = 0;
  for (let i = openIndex; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function replaceLatexCommandTwoArgs(
  input: string,
  commandRegex: RegExp,
  formatter: (arg1: string, arg2: string) => string
): string {
  let text = input;
  let safety = 0;
  while (safety < 30) {
    safety++;
    const match = commandRegex.exec(text);
    if (!match) break;
    const startIdx = match.index;
    const firstBrace = text.indexOf('{', startIdx + match[0].length - 1);
    if (firstBrace === -1) break;
    const firstClose = findMatchingBrace(text, firstBrace);
    if (firstClose === -1) break;

    let secondStart = firstClose + 1;
    while (secondStart < text.length && /\s/.test(text[secondStart])) secondStart++;
    if (text[secondStart] !== '{') break;
    const secondClose = findMatchingBrace(text, secondStart);
    if (secondClose === -1) break;

    const arg1 = text.slice(firstBrace + 1, firstClose);
    const arg2 = text.slice(secondStart + 1, secondClose);
    const replacement = formatter(arg1, arg2);
    text = text.slice(0, startIdx) + replacement + text.slice(secondClose + 1);
  }
  return text;
}

function replaceLatexCommandOneArg(
  input: string,
  commandRegex: RegExp,
  formatter: (arg1: string) => string
): string {
  let text = input;
  let safety = 0;
  while (safety < 30) {
    safety++;
    const match = commandRegex.exec(text);
    if (!match) break;
    const startIdx = match.index;
    const firstBrace = text.indexOf('{', startIdx + match[0].length - 1);
    if (firstBrace === -1) break;
    const firstClose = findMatchingBrace(text, firstBrace);
    if (firstClose === -1) break;

    const arg1 = text.slice(firstBrace + 1, firstClose);
    const replacement = formatter(arg1);
    text = text.slice(0, startIdx) + replacement + text.slice(firstClose + 1);
  }
  return text;
}

export function latexSegmentToIndonesian(rawLatex: string): string {
  let s = rawLatex.trim();

  // Remove display/styling wrappers
  s = s.replace(/\\displaystyle/g, ' ');
  s = s.replace(/\\left\s*/g, ' ');
  s = s.replace(/\\right\s*/g, ' ');
  s = s.replace(/\\quad/g, ', ');
  s = s.replace(/\\qquad/g, ', ');
  s = s.replace(/\\,/g, ' ');

  // Text macros
  s = replaceLatexCommandOneArg(s, /\\text\s*\{/, (inner) => ` ${inner} `);
  s = replaceLatexCommandOneArg(s, /\\xrightarrow\s*\{/, (inner) => ` menjadi ${inner} `);

  // Limit patterns
  s = s.replace(/\\lim_\{x\s*\\to\s*\\infty\}/g, 'limit x mendekati tak hingga dari ');
  s = s.replace(/\\lim_\{x\s*\\to\s*([^}]+)\}/g, (_m, target) => `limit x mendekati ${target} dari `);
  s = s.replace(/\\lim/g, 'limit ');

  // Fractions (\frac, \dfrac)
  s = replaceLatexCommandTwoArgs(
    s,
    /\\d?frac\s*\{/,
    (num, den) => `${num} per ${den}`
  );

  // Square roots
  s = replaceLatexCommandOneArg(s, /\\sqrt\s*\{/, (inner) => `akar kuadrat dari (${inner})`);

  // Trig functions & powers like \sin^2 3x, \cos^2 5x, \tan^2 4x
  s = s.replace(/\\sin\^2/g, 'sinus kuadrat');
  s = s.replace(/\\cos\^2/g, 'kosinus kuadrat');
  s = s.replace(/\\tan\^2/g, 'tangen kuadrat');
  s = s.replace(/\\sin/g, 'sinus ');
  s = s.replace(/\\cos/g, 'kosinus ');
  s = s.replace(/\\tan/g, 'tangen ');

  // Special symbols
  s = s.replace(/\\dots/g, 'titik titik');
  s = s.replace(/\\ldots/g, 'titik titik');
  s = s.replace(/\\pi/g, ' pi ');
  s = s.replace(/\\infty/g, ' tak hingga ');
  s = s.replace(/\\pm/g, ' plus minus ');
  s = s.replace(/\\times/g, ' kali ');
  s = s.replace(/\\cdot/g, ' kali ');
  s = s.replace(/\\div/g, ' dibagi ');
  s = s.replace(/\\neq/g, ' tidak sama dengan ');
  s = s.replace(/\\le/g, ' kurang dari atau sama dengan ');
  s = s.replace(/\\ge/g, ' lebih dari atau sama dengan ');
  s = s.replace(/\\iff/g, ' jika dan hanya jika ');
  s = s.replace(/\\implies/g, ' maka ');
  s = s.replace(/\\to/g, ' mendekati ');
  s = s.replace(/\\approx/g, ' kira-kira sama dengan ');
  s = s.replace(/\\equiv/g, ' dengan persamaan ');
  s = s.replace(/\\perp/g, ' tegak lurus ');
  s = s.replace(/\\angle/g, ' sudut ');
  s = s.replace(/\\triangle/g, ' segitiga ');
  s = s.replace(/\\mathbb\{R\}/g, ' bilangan real ');
  s = s.replace(/\\in/g, ' anggota ');
  s = s.replace(/\\max/g, ' nilai maksimum ');
  s = s.replace(/\\alpha/g, ' alfa ');
  s = s.replace(/\^\\circ/g, ' derajat ');
  s = s.replace(/\\circ/g, ' derajat ');

  // Exponents like ^{2}, ^2, ^3, ^n
  s = s.replace(/\^\{2\}/g, ' kuadrat');
  s = s.replace(/\^2/g, ' kuadrat');
  s = s.replace(/\^\{3\}/g, ' pangkat tiga');
  s = s.replace(/\^3/g, ' pangkat tiga');
  s = s.replace(/\^\{([^}]+)\}/g, (_m, exp) => ` pangkat ${exp}`);
  s = s.replace(/\^([a-zA-Z0-9]+)/g, (_m, exp) => ` pangkat ${exp}`);

  // Subscripts like _{1}, _1, _{lingkaran}
  s = s.replace(/_\{([^}]+)\}/g, (_m, sub) => ` ${sub}`);
  s = s.replace(/_([a-zA-Z0-9]+)/g, (_m, sub) => ` ${sub}`);

  // Operators & spacing
  s = s.replace(/=/g, ' sama dengan ');
  s = s.replace(/</g, ' kurang dari ');
  s = s.replace(/>/g, ' lebih dari ');
  s = s.replace(/\+/g, ' tambah ');
  s = s.replace(/ - /g, ' kurang ');
  s = s.replace(/(^|\(|\[)\s*-/g, '$1 negatif ');
  s = s.replace(/([a-zA-Z0-9)])-/g, '$1 kurang ');
  s = s.replace(/\|([^|]+)\|/g, ' nilai mutlak $1 ');

  // Remove remaining braces or backslashes
  s = s.replace(/\\[a-zA-Z]+/g, ' ');
  s = s.replace(/[{}]/g, ' ');

  // Normalize comma decimal in Indonesian like 2{,}01
  s = s.replace(/(\d)\s*,\s*(\d)/g, '$1 koma $2');

  // Clean excessive spaces
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

export function mathToSpeechText(textWithLatex: string): string {
  let result = textWithLatex;

  // Handle display math $$...$$ first
  result = result.replace(/\$\$([\s\S]*?)\$\$/g, (_m, inner) => {
    return ` ${latexSegmentToIndonesian(inner)} `;
  });

  // Handle inline math $...$
  result = result.replace(/\$([^$]+)\$/g, (_m, inner) => {
    return ` ${latexSegmentToIndonesian(inner)} `;
  });

  // Convert Unicode subscripts/symbols sometimes present in prose
  result = result
    .replace(/∠/g, 'sudut ')
    .replace(/°/g, ' derajat')
    .replace(/₁/g, ' satu')
    .replace(/₂/g, ' dua')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  return result;
}

export function buildQuestionNarrationScript(question: QuestionItem): string {
  const parts: string[] = [];
  parts.push(`Soal nomor ${question.id}. Materi ${question.topic}.`);
  if (question.stimulus) {
    parts.push(mathToSpeechText(question.stimulus));
  }
  parts.push(mathToSpeechText(question.prompt));

  const letters: OptionLetter[] = ['A', 'B', 'C', 'D', 'E'];
  for (const letter of letters) {
    parts.push(`Pilihan ${letter}: ${mathToSpeechText(question.options[letter])}.`);
  }

  return parts.join(' ');
}

export function buildExplanationNarrationScript(question: QuestionItem): string {
  const exp = question.explanation;
  const parts: string[] = [];
  parts.push(`Bimbingan Mr Jo untuk pembahasan soal nomor ${question.id}.`);
  parts.push(`Konsep yang digunakan: ${mathToSpeechText(exp.konsep)}`);
  parts.push(`Landasan teori: ${mathToSpeechText(exp.landasanTeori)}`);

  if (exp.rumusPenting.length > 0) {
    const formulas = exp.rumusPenting.map((f) => latexSegmentToIndonesian(f)).join('. ');
    parts.push(`Rumus penting: ${formulas}.`);
  }

  parts.push('Penyelesaian sistematis:');
  for (const step of exp.langkah) {
    parts.push(`${mathToSpeechText(step.judul)}. ${mathToSpeechText(step.isi)}`);
  }

  parts.push(`Pemeriksaan hasil: ${mathToSpeechText(exp.pemeriksaan)}`);
  parts.push(`Kesimpulan: ${mathToSpeechText(exp.kesimpulan)}`);
  parts.push(
    `Ingat rumus: ${latexSegmentToIndonesian(exp.ingatRumus.formula)}. ${mathToSpeechText(exp.ingatRumus.catatan)}`
  );

  return parts.join(' ');
}

export function splitSpeechIntoChunks(text: string, maxLength = 210): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];

  const sentences = cleaned.split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    if (!sentence) continue;
    if ((current + ' ' + sentence).trim().length <= maxLength) {
      current = (current + ' ' + sentence).trim();
    } else {
      if (current) chunks.push(current);
      if (sentence.length <= maxLength) {
        current = sentence;
      } else {
        // Split very long sentence by commas or words
        const words = sentence.split(' ');
        let buf = '';
        for (const w of words) {
          if ((buf + ' ' + w).trim().length <= maxLength) {
            buf = (buf + ' ' + w).trim();
          } else {
            if (buf) chunks.push(buf);
            buf = w;
          }
        }
        current = buf;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}
