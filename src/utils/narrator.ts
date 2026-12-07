import { splitSpeechIntoChunks } from './mathSpeech';

export type NarratorStatus = 'idle' | 'playing' | 'paused' | 'unsupported';

export interface VoiceSelectionInfo {
  voice: SpeechSynthesisVoice | null;
  label: string;
  isMaleIndonesian: boolean;
}

const MALE_ID_HINTS = ['ardi', 'andika', 'male', 'pria', 'laki', 'budi', 'joko', 'david'];
const FEMALE_ID_HINTS = ['damayanti', 'gadis', 'female', 'wanita'];

export function pickIndonesianTeacherVoice(
  voices: SpeechSynthesisVoice[]
): VoiceSelectionInfo {
  if (!voices.length) {
    return { voice: null, label: 'Suara sistem default', isMaleIndonesian: false };
  }

  const indonesianVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith('id')
  );

  if (indonesianVoices.length > 0) {
    const maleCandidate = indonesianVoices.find((v) => {
      const name = v.name.toLowerCase();
      return (
        MALE_ID_HINTS.some((hint) => name.includes(hint)) &&
        !FEMALE_ID_HINTS.some((f) => name.includes(f))
      );
    });
    if (maleCandidate) {
      return {
        voice: maleCandidate,
        label: `${maleCandidate.name} (${maleCandidate.lang})`,
        isMaleIndonesian: true,
      };
    }

    const nonFemaleCandidate = indonesianVoices.find((v) => {
      const name = v.name.toLowerCase();
      return !FEMALE_ID_HINTS.some((f) => name.includes(f));
    });
    if (nonFemaleCandidate) {
      return {
        voice: nonFemaleCandidate,
        label: `${nonFemaleCandidate.name} (${nonFemaleCandidate.lang})`,
        isMaleIndonesian: false,
      };
    }

    return {
      voice: indonesianVoices[0],
      label: `${indonesianVoices[0].name} (${indonesianVoices[0].lang})`,
      isMaleIndonesian: false,
    };
  }

  return {
    voice: voices[0],
    label: `Fallback: ${voices[0].name} (${voices[0].lang})`,
    isMaleIndonesian: false,
  };
}

class MrJoNarratorController {
  private activeTargetId: string | null = null;
  private status: NarratorStatus = 'idle';
  private chunks: string[] = [];
  private chunkIndex = 0;
  private lastText = '';
  private sessionToken = 0;
  private listeners = new Set<() => void>();
  private voices: SpeechSynthesisVoice[] = [];
  private voicesBound = false;

  constructor() {
    this.ensureSupportCheck();
  }

  public isSupported(): boolean {
    return (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined'
    );
  }

  private ensureSupportCheck(): void {
    if (!this.isSupported()) {
      this.status = 'unsupported';
      return;
    }
    if (!this.voicesBound) {
      this.voicesBound = true;
      const refresh = () => {
        this.voices = window.speechSynthesis.getVoices();
        this.notify();
      };
      refresh();
      window.speechSynthesis.addEventListener?.('voiceschanged', refresh);
    }
  }

  public subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private notify(): void {
    for (const fn of this.listeners) {
      fn();
    }
  }

  public getState(): {
    status: NarratorStatus;
    activeTargetId: string | null;
    voiceLabel: string;
    isSupported: boolean;
  } {
    this.ensureSupportCheck();
    const voiceInfo = pickIndonesianTeacherVoice(this.voices);
    return {
      status: this.isSupported() ? this.status : 'unsupported',
      activeTargetId: this.activeTargetId,
      voiceLabel: voiceInfo.label,
      isSupported: this.isSupported(),
    };
  }

  public play(targetId: string, text: string): void {
    this.ensureSupportCheck();
    if (!this.isSupported()) {
      this.status = 'unsupported';
      this.notify();
      return;
    }

    this.stopInternal(false);
    this.activeTargetId = targetId;
    this.lastText = text;
    this.chunks = splitSpeechIntoChunks(text, 200);
    this.chunkIndex = 0;

    if (this.chunks.length === 0) {
      this.status = 'idle';
      this.activeTargetId = null;
      this.notify();
      return;
    }

    this.status = 'playing';
    this.notify();
    this.speakCurrentChunk();
  }

  private speakCurrentChunk(): void {
    if (!this.isSupported()) return;
    if (this.chunkIndex >= this.chunks.length) {
      this.status = 'idle';
      this.activeTargetId = null;
      this.notify();
      return;
    }

    const token = ++this.sessionToken;
    const utterance = new SpeechSynthesisUtterance(this.chunks[this.chunkIndex]);
    const voiceInfo = pickIndonesianTeacherVoice(
      this.voices.length ? this.voices : window.speechSynthesis.getVoices()
    );

    if (voiceInfo.voice) {
      utterance.voice = voiceInfo.voice;
      utterance.lang = voiceInfo.voice.lang || 'id-ID';
    } else {
      utterance.lang = 'id-ID';
    }

    // Calm, authoritative teacher pacing
    utterance.rate = 0.94;
    utterance.pitch = voiceInfo.isMaleIndonesian ? 0.98 : 0.88;
    utterance.volume = 1;

    utterance.onend = () => {
      if (token !== this.sessionToken) return;
      if (this.status !== 'playing') return;
      this.chunkIndex += 1;
      if (this.chunkIndex < this.chunks.length) {
        this.speakCurrentChunk();
      } else {
        this.status = 'idle';
        this.activeTargetId = null;
        this.notify();
      }
    };

    utterance.onerror = () => {
      if (token !== this.sessionToken) return;
      this.status = 'idle';
      this.activeTargetId = null;
      this.notify();
    };

    window.speechSynthesis.speak(utterance);
  }

  public pause(): void {
    if (!this.isSupported() || this.status !== 'playing') return;
    window.speechSynthesis.pause();
    this.status = 'paused';
    this.notify();
  }

  public resume(): void {
    if (!this.isSupported() || this.status !== 'paused') return;
    window.speechSynthesis.resume();
    this.status = 'playing';
    this.notify();
  }

  public repeat(targetId: string, text: string): void {
    this.play(targetId, text || this.lastText);
  }

  public stop(): void {
    this.stopInternal(true);
  }

  private stopInternal(shouldNotify: boolean): void {
    this.sessionToken += 1;
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
    }
    this.status = this.isSupported() ? 'idle' : 'unsupported';
    this.activeTargetId = null;
    this.chunks = [];
    this.chunkIndex = 0;
    if (shouldNotify) {
      this.notify();
    }
  }
}

export const mrJoNarrator = new MrJoNarratorController();
