export type MusicTheme = 'dashboard' | 'kerala' | 'quiz' | 'none';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isUnlocked = false;
  private musicEnabled = false;
  private sfxMuted = false;
  private currentTheme: MusicTheme = 'none';
  private loopTimer: number | null = null;
  private stepIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock() {
    this.isUnlocked = true;
    this.ensureContext();
  }

  public getMusicEnabled() {
    return this.musicEnabled;
  }

  public getSfxMuted() {
    return this.sfxMuted;
  }

  public setSfxMuted(muted: boolean) {
    this.sfxMuted = muted;
  }

  public setMusicEnabled(enabled: boolean, theme: MusicTheme = 'dashboard') {
    this.unlock();
    this.musicEnabled = enabled;
    if (!enabled) {
      this.stopMusicLoop();
    } else {
      this.playTheme(theme);
    }
  }

  public playTheme(theme: MusicTheme) {
    this.currentTheme = theme;
    if (!this.musicEnabled || !this.isUnlocked || theme === 'none') {
      this.stopMusicLoop();
      return;
    }
    this.stopMusicLoop();
    this.stepIndex = 0;

    // Friendly low-volume synthesized melodies matching the 3 requested loops
    const patterns: Record<Exclude<MusicTheme, 'none'>, { bpm: number; notes: number[]; wave: OscillatorType; vol: number }> = {
      dashboard: {
        // "Chinnu's Adventure": bright major bouncy marimba + ukulele
        bpm: 108,
        notes: [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33],
        wave: 'triangle',
        vol: 0.035,
      },
      kerala: {
        // "Backwater Breeze": warm gentle flute-like pentatonic
        bpm: 95,
        notes: [440.0, 523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25],
        wave: 'sine',
        vol: 0.032,
      },
      quiz: {
        // "Brain Spark": playful game-show pizzicato
        bpm: 118,
        notes: [587.33, 587.33, 739.99, 880.0, 739.99, 659.25, 739.99, 880.0],
        wave: 'triangle',
        vol: 0.03,
      },
    };

    const cfg = patterns[theme];
    const stepMs = (60 / cfg.bpm / 2) * 1000;

    this.loopTimer = window.setInterval(() => {
      if (!this.musicEnabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const freq = cfg.notes[this.stepIndex % cfg.notes.length];
      this.playTone(freq, 0.19, cfg.wave, cfg.vol);
      if (this.stepIndex % 4 === 0) {
        this.playTone(freq / 2, 0.25, 'sine', cfg.vol * 0.65);
      }
      this.stepIndex += 1;
    }, stepMs);
  }

  private stopMusicLoop() {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  private playTone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.09, delay = 0) {
    if (this.sfxMuted && volume >= 0.04) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, volume), now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playTap() {
    this.unlock();
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.07);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  public playDistrictClick(coastal: boolean) {
    this.unlock();
    if (this.sfxMuted) return;
    if (coastal) {
      // Gentle chime + water ripple arpeggio
      this.playTone(523.25, 0.16, 'sine', 0.09, 0);
      this.playTone(659.25, 0.2, 'sine', 0.08, 0.07);
      this.playTone(783.99, 0.26, 'triangle', 0.07, 0.14);
    } else {
      // Bird chirp hill chime
      this.playTone(880, 0.08, 'sine', 0.07, 0);
      this.playTone(1174.66, 0.12, 'sine', 0.08, 0.07);
      this.playTone(987.77, 0.15, 'triangle', 0.07, 0.15);
    }
  }

  public playCorrect() {
    this.unlock();
    if (this.sfxMuted) return;
    // Rising 3-note major xylophone chime (C5 -> E5 -> G5) + star shimmer
    this.playTone(523.25, 0.18, 'triangle', 0.11, 0);
    this.playTone(659.25, 0.18, 'triangle', 0.11, 0.09);
    this.playTone(783.99, 0.28, 'triangle', 0.12, 0.18);
    this.playTone(1046.5, 0.35, 'sine', 0.08, 0.27);
  }

  public playIncorrect() {
    this.unlock();
    if (this.sfxMuted) return;
    // Soft, warm low marimba "boop-boop" (never harsh buzzer)
    this.playTone(293.66, 0.16, 'sine', 0.09, 0);
    this.playTone(246.94, 0.24, 'sine', 0.09, 0.14);
  }

  public playSnap() {
    this.unlock();
    if (this.sfxMuted) return;
    this.playTone(680, 0.06, 'triangle', 0.1, 0);
    this.playTone(920, 0.09, 'sine', 0.08, 0.03);
  }

  public playCelebration() {
    this.unlock();
    if (this.sfxMuted) return;
    // Cheerful fanfare arpeggio
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.1, 0.2, 0.32, 0.48, 0.6];
    notes.forEach((n, idx) => {
      this.playTone(n, idx === notes.length - 1 ? 0.55 : 0.18, 'triangle', 0.12, times[idx]);
    });
  }

  public playShutter() {
    this.unlock();
    if (this.sfxMuted) return;
    this.playTone(950, 0.04, 'square', 0.06, 0);
    this.playTone(520, 0.08, 'triangle', 0.09, 0.05);
  }

  public playInstrument(type: 'chenda' | 'flute' | 'tabla' | 'veena') {
    this.unlock();
    if (this.sfxMuted) return;
    if (type === 'chenda') {
      // Rhythmic drum hits
      [0, 0.14, 0.28, 0.38, 0.52].forEach((d, idx) => {
        this.playTone(idx % 2 === 0 ? 155 : 215, 0.12, 'triangle', 0.16, d);
      });
    } else if (type === 'flute') {
      // Bansuri sweet melody
      [587.33, 659.25, 783.99, 880, 783.99].forEach((f, idx) => {
        this.playTone(f, 0.28, 'sine', 0.1, idx * 0.22);
      });
    } else if (type === 'tabla') {
      [260, 180, 320, 260, 180].forEach((f, idx) => {
        this.playTone(f, 0.14, 'sine', 0.14, idx * 0.15);
      });
    } else {
      // Veena plucked resonance
      [440, 554.37, 659.25, 880].forEach((f, idx) => {
        this.playTone(f, 0.42, 'sawtooth', 0.05, idx * 0.18);
      });
    }
  }

  public speakText(text: string, lang: 'en' | 'ml') {
    this.unlock();
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'ml' ? 'ml-IN' : 'en-IN';
      utterance.rate = 0.94;
      utterance.pitch = 1.12;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Speech synthesis unavailable in browser; silent graceful fallback
    }
  }
}

export const soundEngine = new SoundEngine();
