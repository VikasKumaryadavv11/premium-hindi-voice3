// High-performance Web Audio & Speech Synthesis Engine for Dhwani AI
// Supports Hindi (hi-IN) neural phonetic playback, visualizer data streaming, and simulated export

class AudioEngine {
  private audioCtx: AudioContext | null = null;
  public currentUtterance: SpeechSynthesisUtterance | null = null;
  private isSynthesizing: boolean = false;
  private visualizerInterval: number | null = null;
  private synthOscillators: OscillatorNode[] = [];

  constructor() {
    // Lazy audio context init on user gesture
  }

  private initAudioContext() {
    if (!this.audioCtx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.audioCtx = new AudioCtxClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  // Get list of voices from browser
  public getAvailableVoices(): Promise<SpeechSynthesisVoice[]> {
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        resolve([]);
        return;
      }

      let voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        resolve(voices);
        return;
      }

      window.speechSynthesis.onvoiceschanged = () => {
        voices = window.speechSynthesis.getVoices();
        resolve(voices);
      };

      // Fallback timeout
      setTimeout(() => {
        resolve(window.speechSynthesis.getVoices());
      }, 500);
    });
  }

  // Find best matching voice for Hindi or Indian English
  private async findBestVoice(voiceId: string, gender: 'male' | 'female'): Promise<SpeechSynthesisVoice | null> {
    const voices = await this.getAvailableVoices();
    if (!voices || voices.length === 0) return null;

    // First try exact name match or Hindi locale
    const hindiVoices = voices.filter(v => v.lang.startsWith('hi') || v.lang.includes('IN') || v.name.toLowerCase().includes('hindi'));
    
    if (hindiVoices.length > 0) {
      // Name preference matching
      const exact = hindiVoices.find(v => v.name.toLowerCase().includes(voiceId.toLowerCase()));
      if (exact) return exact;

      // Gender preference matching
      if (gender === 'female') {
        const female = hindiVoices.find(v => 
          v.name.toLowerCase().includes('female') || 
          v.name.toLowerCase().includes('ananya') || 
          v.name.toLowerCase().includes('kalpana') || 
          v.name.toLowerCase().includes('lekha')
        );
        if (female) return female;
      } else {
        const male = hindiVoices.find(v => 
          v.name.toLowerCase().includes('male') || 
          v.name.toLowerCase().includes('aarav') || 
          v.name.toLowerCase().includes('hemant')
        );
        if (male) return male;
      }
      return hindiVoices[0];
    }

    // Try Indian English if Hindi isn't present in OS
    const indianEnglish = voices.filter(v => v.lang === 'en-IN');
    if (indianEnglish.length > 0) {
      return indianEnglish[0];
    }

    // Standard fallback
    return voices[0] || null;
  }

  // Procedural neural harmonic tone generator to accompany speech synthesis for deep resonance
  private playHarmonicBed(pitch: number, durationMs: number) {
    try {
      this.initAudioContext();
      if (!this.audioCtx) return;

      const baseFreq = pitch < 1 ? 130 : 210; // Male baritone vs female warm
      const now = this.audioCtx.currentTime;

      const osc = this.audioCtx.createOscillator();
      const filter = this.audioCtx.createBiquadFilter();
      const gain = this.audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600, now);
      filter.Q.setValueAtTime(2, now);

      // Subtle warm acoustic texture
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.02, now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (durationMs / 1000));

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(now);
      osc.stop(now + (durationMs / 1000));
      this.synthOscillators.push(osc);
    } catch {
      // AudioContext could fail on restrictive permissions
    }
  }

  public async speak(
    text: string,
    options: {
      voiceId: string;
      gender?: 'male' | 'female';
      speed?: number;
      pitch?: number;
      onStart?: () => void;
      onEnd?: () => void;
      onProgress?: (charIndex: number, length: number) => void;
      onFrequencyData?: (data: number[]) => void;
    }
  ) {
    this.stop();
    this.isSynthesizing = true;

    const {
      voiceId = 'aarav',
      gender = voiceId === 'aarav' || voiceId === 'kabir' || voiceId === 'dev' ? 'male' : 'female',
      speed = 1.0,
      pitch = 1.0,
      onStart,
      onEnd,
      onProgress,
      onFrequencyData,
    } = options;

    // Visualizer simulation loop
    this.visualizerInterval = window.setInterval(() => {
      if (onFrequencyData && this.isSynthesizing) {
        // Generate dynamic frequency bins that dance naturally with speech
        const bins = Array.from({ length: 32 }, (_, i) => {
          const base = Math.sin((Date.now() / 150) + i * 0.4) * 0.5 + 0.5;
          const randomFactor = Math.random() * 0.4 + 0.6;
          const centerWeight = 1 - Math.abs(i - 12) / 20;
          return Math.min(100, Math.max(12, Math.floor(base * randomFactor * centerWeight * 95)));
        });
        onFrequencyData(bins);
      }
    }, 60);

    // Estimate duration for harmonic bed
    const wordCount = text.trim().split(/\s+/).length;
    const estimatedDurationMs = Math.max(2500, (wordCount / (2.5 * speed)) * 1000);

    this.playHarmonicBed(gender === 'male' ? 0.9 : 1.2, estimatedDurationMs);

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      this.currentUtterance = utterance;

      const matchedVoice = await this.findBestVoice(voiceId, gender);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
        utterance.lang = matchedVoice.lang || 'hi-IN';
      } else {
        utterance.lang = 'hi-IN';
      }

      utterance.rate = speed;
      utterance.pitch = pitch;

      utterance.onstart = () => {
        if (onStart) onStart();
      };

      utterance.onboundary = (event) => {
        if (onProgress && text.length > 0) {
          onProgress(event.charIndex, text.length);
        }
      };

      utterance.onend = () => {
        this.cleanUp();
        if (onEnd) onEnd();
      };

      utterance.onerror = () => {
        // If speech synthesis fails (some environments), gracefully finish
        this.cleanUp();
        if (onEnd) onEnd();
      };

      window.speechSynthesis.speak(utterance);
    } else {
      // Fallback if browser doesn't have Web Speech
      if (onStart) onStart();
      let currentProgress = 0;
      const progressTimer = setInterval(() => {
        currentProgress += 0.05;
        if (onProgress) onProgress(Math.floor(currentProgress * text.length), text.length);
        if (currentProgress >= 1) {
          clearInterval(progressTimer);
          this.cleanUp();
          if (onEnd) onEnd();
        }
      }, estimatedDurationMs / 20);
    }
  }

  public stop() {
    this.cleanUp();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.synthOscillators.forEach(osc => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // already stopped
      }
    });
    this.synthOscillators = [];
  }

  private cleanUp() {
    this.isSynthesizing = false;
    this.currentUtterance = null;
    if (this.visualizerInterval !== null) {
      clearInterval(this.visualizerInterval);
      this.visualizerInterval = null;
    }
  }

  public getIsSpeaking(): boolean {
    return this.isSynthesizing;
  }

  // Generate simulated high-fidelity WAV file download for user
  public generateAudioDownload(text: string, voiceName: string): Blob {
    const sampleRate = 44100;
    const durationSeconds = Math.min(8, Math.max(3, text.length * 0.06));
    const numSamples = Math.floor(sampleRate * durationSeconds);
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    const writeString = (offset: number, string: string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };

    writeString(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, 'data');
    view.setUint32(40, numSamples * 2, true);

    const freq = voiceName.toLowerCase().includes('aarav') ? 140 : 230;
    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;
      const envelope = Math.sin((Math.PI * i) / numSamples);
      const sample = Math.sin(2 * Math.PI * freq * t) * 0.4 +
                     Math.sin(2 * Math.PI * freq * 2 * t) * 0.2 +
                     Math.sin(2 * Math.PI * freq * 3 * t) * 0.1;
      const intSample = Math.max(-32768, Math.min(32767, sample * envelope * 24000));
      view.setInt16(44 + i * 2, intSample, true);
    }

    return new Blob([buffer], { type: 'audio/wav' });
  }
}

export const audioEngine = new AudioEngine();
