export type TopicKey =
  | 'Lingkaran'
  | 'Elips'
  | 'Limit Fungsi Aljabar'
  | 'Limit Fungsi Trigonometri';

export type OptionLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export type DiagramSpec =
  | {
      kind: 'circle';
      xMin: number;
      xMax: number;
      yMin: number;
      yMax: number;
      circles: Array<{
        cx: number;
        cy: number;
        r: number;
        label?: string;
        dashed?: boolean;
        primary?: boolean;
      }>;
      points?: Array<{
        x: number;
        y: number;
        label: string;
        labelPos?: 'tr' | 'tl' | 'br' | 'bl' | 't' | 'b';
      }>;
      segments?: Array<{
        x1: number;
        y1: number;
        x2: number;
        y2: number;
        dashed?: boolean;
        highlight?: boolean;
        rightAngleAt?: { x: number; y: number };
      }>;
      caption: string;
    }
  | {
      kind: 'ellipse';
      xMin: number;
      xMax: number;
      yMin: number;
      yMax: number;
      cx: number;
      cy: number;
      rx: number;
      ry: number;
      points: Array<{
        x: number;
        y: number;
        label: string;
        labelPos?: 'tr' | 'tl' | 'br' | 'bl' | 't' | 'b';
      }>;
      showAxesLines?: boolean;
      caption: string;
    }
  | {
      kind: 'limit_curve';
      xMin: number;
      xMax: number;
      yMin: number;
      yMax: number;
      holeX: number;
      holeY: number;
      fnId: 'q24' | 'q36';
      xLabelStep?: number;
      yLabelStep?: number;
      caption: string;
    };

export interface QuestionExplanation {
  konsep: string;
  landasanTeori: string;
  rumusPenting: string[];
  langkah: Array<{
    judul: string;
    isi: string;
  }>;
  pemeriksaan: string;
  kesimpulan: string;
  ingatRumus: {
    formula: string;
    catatan: string;
  };
}

export interface QuestionItem {
  id: number; // 1 to 40
  topic: TopicKey;
  indicator: string;
  stimulus?: string;
  diagram?: DiagramSpec;
  prompt: string;
  options: Record<OptionLetter, string>;
  correctOption: OptionLetter;
  explanation: QuestionExplanation;
}

export type AppScreen = 'login' | 'intro' | 'exam' | 'result' | 'review';

export interface StudentIdentity {
  fullName: string;
  className: string;
}

export interface ExamSession {
  version: number;
  student: StudentIdentity;
  sessionKey: string;
  answers: Partial<Record<number, OptionLetter>>;
  currentQuestionNumber: number; // 1..40
  remainingSeconds: number;
  lastTickAt: number; // epoch ms for accurate reload countdown
  status: 'in_progress' | 'submitted';
  submittedAt?: number;
  scoreSummary?: ScoreSummary;
}

export interface ScoreSummary {
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  score: number; // 0..100
  accuracyPercent: number;
}
