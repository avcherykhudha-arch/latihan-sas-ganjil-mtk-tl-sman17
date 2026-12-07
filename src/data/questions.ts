import type { QuestionItem, TopicKey } from '../types/exam';
import { questionsElips } from './questionsElips';
import { questionsLimitAljabar } from './questionsLimitAljabar';
import { questionsLimitTrigo } from './questionsLimitTrigo';
import { questionsLingkaran } from './questionsLingkaran';

export const ALL_QUESTIONS: QuestionItem[] = [
  ...questionsLingkaran,
  ...questionsElips,
  ...questionsLimitAljabar,
  ...questionsLimitTrigo,
];

export const TOTAL_QUESTIONS = 40;
export const EXAM_DURATION_SECONDS = 90 * 60; // 90 minutes = 5400 seconds

export const TOPIC_DISTRIBUTION: Array<{ topic: TopicKey; count: number; range: string }> = [
  { topic: 'Lingkaran', count: 18, range: 'No. 1 – 18' },
  { topic: 'Elips', count: 5, range: 'No. 19 – 23' },
  { topic: 'Limit Fungsi Aljabar', count: 12, range: 'No. 24 – 35' },
  { topic: 'Limit Fungsi Trigonometri', count: 5, range: 'No. 36 – 40' },
];
