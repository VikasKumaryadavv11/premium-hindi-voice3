import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, Pause, RotateCcw, Download, 
  Wind, Lock, CheckCircle2, Copy, Check, FileText, ChevronDown, 
  Globe, AlertTriangle, RefreshCw, Cpu, Radio, ShieldCheck, Trash2
} from 'lucide-react';
import { EmotionType, ReferenceVoiceAnalysis } from '../types/voiceStudio';
import { VOICE_OPTIONS } from '../data/referenceProfiles';
import { voiceSpeakApi, GeneratedSpeechResult } from '../services/voiceSpeakApi';
import { AudioVisualizer } from './AudioVisualizer';

interface SpeechGeneratorStudioProps {
  referenceProfile: ReferenceVoiceAnalysis;
  lang: 'en' | 'hi';
  onOpenApiKeyModal: () => void;
}

export const SpeechGeneratorStudio: React.FC<SpeechGeneratorStudioProps> = ({
  referenceProfile,
  lang,
  onOpenApiKeyModal,
}) => {
  // Voice & Text state - starts completely EMPTY so user types/pastes their own text
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>('vikram-deep-male');
  const [textInput, setTextInput] = useState<string>('');
  const [detectedLang, setDetectedLang] = useState<'hi' | 'en'>('en');
  const [lastGeneratedText, setLastGeneratedText] = useState<string>('');

  // Controls state
  const [speed, setSpeed] = useState<number>(0.98);
  const [pitch, setPitch] = useState<number>(0.88);
  const [depth, setDepth] = useState<number>(referenceProfile.depthScore || 92);
  const [warmth, setWarmth] = useState<number>(referenceProfile.warmthScore || 89);
  const [emotion, setEmotion] = useState<EmotionType>('Deep Narrative');
  const [enableNaturalBreaths, setEnableNaturalBreaths] = useState<boolean>(true);
  const [isReferenceLocked, setIsReferenceLocked] = useState<boolean>(true);

  // Playback & Audio State
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [frequencyData, setFrequencyData] = useState<number[]>([]);
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(0);
  const [totalTimeSec, setTotalTimeSec] = useState<number>(0);
  const [isDownloadingMp3, setIsDownloadingMp3] = useState<boolean>(false);
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<boolean>(false);
  
  // Validation & Error states
  const [validationWarning, setValidationWarning] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<GeneratedSpeechResult | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [generationLatency, setGenerationLatency] = useState<number | null>(null);
  const [activeModelName, setActiveModelName] = useState<string>('Voice Speak');

  // Audio Player & Web Audio API references
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const currentVoice = VOICE_OPTIONS.find((v) => v.id === selectedVoiceId) || VOICE_OPTIONS[0];

  // Auto-detect language on text input
  useEffect(() => {
    const hindiRegex = /[\u0900-\u097F]/;
    const isHindi = hindiRegex.test(textInput);
    setDetectedLang(isHindi ? 'hi' : 'en');
  }, [textInput]);

  // Sync controls when reference profile changes
  useEffect(() => {
    if (isReferenceLocked) {
      setDepth(referenceProfile.depthScore);
      setWarmth(referenceProfile.warmthScore);
      setSpeed(Math.round((referenceProfile.speakingRateWpm / 140) * 100) / 100);
      setPitch(Math.round((referenceProfile.fundamentalFrequencyHz / 125) * 100) / 100);
      setEmotion(referenceProfile.detectedEmotion);
    }
  }, [referenceProfile, isReferenceLocked]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Whenever user types or pastes new text, invalidate any old audio so old text is NEVER spoken
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setTextInput(newText);
    setValidationWarning(null);
    setApiError(null);

    // If text changed from what was generated, stop and reset playback
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    setIsPaused(false);
    setProgressPercent(0);
    setCurrentTimeSec(0);
  };

  const handleClearText = () => {
    setTextInput('');
    setLastResult(null);
    setLastGeneratedText('');
    setValidationWarning(null);
    setApiError(null);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    setIsPaused(false);
    setProgressPercent(0);
  };

  // Set up Web Audio Analyser for live frequency spectrum
  const setupWebAudioVisualizer = (audioElement: HTMLAudioElement) => {
    try {
      if (!audioContextRef.current) {
        const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtxClass) {
          audioContextRef.current = new AudioCtxClass();
        }
      }
      const ctx = audioContextRef.current;
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      if (!analyserRef.current) {
        analyserRef.current = ctx.createAnalyser();
        analyserRef.current.fftSize = 128;
      }

      if (!sourceNodeRef.current) {
        sourceNodeRef.current = ctx.createMediaElementSource(audioElement);
        sourceNodeRef.current.connect(analyserRef.current);
        analyserRef.current.connect(ctx.destination);
      }

      const updateFrequencies = () => {
        if (analyserRef.current && isPlaying && !isPaused) {
          const bufferLength = analyserRef.current.frequencyBinCount;
          const dataArray = new Uint8Array(bufferLength);
          analyserRef.current.getByteFrequencyData(dataArray);

          const bars: number[] = [];
          const step = Math.max(1, Math.floor(bufferLength / 36));
          for (let i = 0; i < 36; i++) {
            const val = dataArray[i * step] || 0;
            bars.push(Math.min(100, Math.max(12, Math.floor((val / 255) * 100))));
          }
          setFrequencyData(bars);
        }
        animationFrameRef.current = requestAnimationFrame(updateFrequencies);
      };

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      animationFrameRef.current = requestAnimationFrame(updateFrequencies);
    } catch {
      // AudioContext could fail on autoplay restrictions
    }
  };

  // Direct Generation via Voice Speak API for the EXACT text entered
  const generateAndPlaySpeech = async () => {
    setApiError(null);
    setValidationWarning(null);

    const exactTextToSpeak = textInput.trim();

    // 1. Validate that input is not empty
    if (!exactTextToSpeak) {
      setValidationWarning('Text input is empty! Please type or paste a sentence into the text box before generating voice.');
      return;
    }

    // 2. Stop any previous audio
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    setIsPaused(false);
    setIsGenerating(true);
    setProgressPercent(0);
    setCurrentTimeSec(0);

    const startTime = performance.now();

    // Map UI voice to Voice Speak prebuilt names:
    let prebuiltVoice = 'Fenrir';
    if (selectedVoiceId === 'kabir-conversational-male') prebuiltVoice = 'Puck';
    else if (selectedVoiceId === 'aarav-news-male') prebuiltVoice = 'Charon';
    else if (selectedVoiceId === 'ananya-storyteller-female') prebuiltVoice = 'Aoede';
    else if (selectedVoiceId === 'meera-assistant-female') prebuiltVoice = 'Kore';
    else prebuiltVoice = currentVoice.gender === 'female' ? 'Aoede' : 'Fenrir';

    try {
      // Call Voice Speak model with the EXACT text ONLY
      const result = await voiceSpeakApi.generateSpeech({
        text: exactTextToSpeak,
        voice: prebuiltVoice,
        gender: currentVoice.gender,
        language: detectedLang,
        speed,
        pitch,
        depth,
        warmth,
        emotion,
        referenceProfile: isReferenceLocked ? referenceProfile : undefined,
      });

      const elapsedMs = Math.round(performance.now() - startTime);
      setGenerationLatency(elapsedMs);
      setActiveModelName(`Voice Speak (${result.modelUsed})`);
      setLastResult(result);
      setLastGeneratedText(exactTextToSpeak);
      setIsGenerating(false);

      // Play the newly generated speech immediately
      playAudio(result.audioUrl, result.durationSeconds);
    } catch (err: any) {
      setIsGenerating(false);
      console.error('Voice Speak generation error:', err);
      setApiError(
        err.message || 'Failed to connect to Voice Speak AI model. Please check network connection or API key.'
      );
    }
  };

  const playAudio = (url: string, durationEstimate: number) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(url);
    audioRef.current = audio;
    audio.playbackRate = speed;

    audio.onloadedmetadata = () => {
      setTotalTimeSec(audio.duration || durationEstimate || 3);
    };

    audio.ontimeupdate = () => {
      if (audio.duration) {
        setCurrentTimeSec(audio.currentTime);
        setProgressPercent((audio.currentTime / audio.duration) * 100);
      }
    };

    audio.onplay = () => {
      setIsPlaying(true);
      setIsPaused(false);
      setupWebAudioVisualizer(audio);
    };

    audio.onpause = () => {
      if (audio.currentTime < audio.duration) {
        setIsPaused(true);
      }
    };

    audio.onended = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setProgressPercent(100);
      setTimeout(() => setProgressPercent(0), 400);
    };

    audio.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setApiError('Audio playback failed in browser. Could not decode generated speech stream.');
    };

    audio.play().catch((err) => {
      console.warn('Autoplay blocked:', err);
      setIsPlaying(false);
    });
  };

  // Play / Pause / Resume controls
  // The primary action is intentionally generation-only: it always reads the
  // current textarea value instead of replaying an older result.
  const handleGenerateVoice = () => {
    if (isGenerating) return;

    const currentExact = textInput.trim();
    if (!currentExact) {
      setValidationWarning('Text input is empty! Please type or paste a sentence into the text box before generating voice.');
      return;
    }

    // If user modified text or hasn't generated this text yet, ALWAYS generate fresh audio!
    if (!lastResult || currentExact !== lastGeneratedText) {
      generateAndPlaySpeech();
      return;
    }

    generateAndPlaySpeech();
  };

  const handleRegenerate = () => {
    generateAndPlaySpeech();
  };

  // Download MP3 of the current text
  const handleDownloadMp3 = async () => {
    const exactTextToSpeak = textInput.trim();
    if (!exactTextToSpeak) {
      setValidationWarning('Cannot download empty text! Please enter text first.');
      return;
    }

    try {
      setIsDownloadingMp3(true);
      let mp3BlobToSave = (lastResult && lastGeneratedText === exactTextToSpeak) ? lastResult.mp3Blob : null;

      if (!mp3BlobToSave) {
        // Generate audio for this exact text first
        let prebuiltVoice = 'Fenrir';
        if (selectedVoiceId === 'kabir-conversational-male') prebuiltVoice = 'Puck';
        else if (selectedVoiceId === 'aarav-news-male') prebuiltVoice = 'Charon';
        else if (selectedVoiceId === 'ananya-storyteller-female') prebuiltVoice = 'Aoede';
        else if (selectedVoiceId === 'meera-assistant-female') prebuiltVoice = 'Kore';
        else prebuiltVoice = currentVoice.gender === 'female' ? 'Aoede' : 'Fenrir';

        const result = await voiceSpeakApi.generateSpeech({
          text: exactTextToSpeak,
          voice: prebuiltVoice,
          gender: currentVoice.gender,
          language: detectedLang,
          speed,
          pitch,
          depth,
          warmth,
          emotion,
          referenceProfile: isReferenceLocked ? referenceProfile : undefined,
        });
        setLastResult(result);
        setLastGeneratedText(exactTextToSpeak);
        mp3BlobToSave = result.mp3Blob;
      }

      const url = URL.createObjectURL(mp3BlobToSave);
      const a = document.createElement('a');
      a.href = url;
      a.download = `voice-speak-${currentVoice.id}-${Date.now()}.mp3`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setIsDownloadingMp3(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (err: any) {
      setIsDownloadingMp3(false);
      setApiError(`Failed to download MP3: ${err.message}`);
    }
  };

  const handleCopyText = () => {
    if (!textInput.trim()) return;
    navigator.clipboard.writeText(textInput);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <section id="studio" className="py-16 md:py-24 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-3">
            <Cpu className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
            <span className="font-mono font-bold uppercase tracking-wider">AI Model: Voice Speak</span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400 flex items-center gap-1 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              API Connected & Live
            </span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-3">
            {lang === 'en' ? (
              <>
                Voice Speak AI Studio. <span className="text-gradient-saffron">Exact Text-to-Speech.</span>
              </>
            ) : (
              <>
                वॉइस स्पीक AI स्टूडियो। <span className="text-gradient-saffron">सटीक शब्द-दर-शब्द वाणी।</span>
              </>
            )}
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            {lang === 'en'
              ? 'Type or paste any text below in Hindi or English. The Voice Speak model will speak ONLY your exact sentence, word for word, with zero robotic monotone.'
              : 'नीचे अपना कोई भी हिंदी या अंग्रेज़ी टेक्स्ट लिखें। वॉइस स्पीक मॉडल बिना किसी अतिरिक्त शब्द या रोबोटिक प्रभाव के, केवल आपका लिखा हुआ वाक्य ही बोलेगा।'}
          </p>
        </div>

        {/* Validation Warning Alert */}
        {validationWarning && (
          <div className="max-w-4xl mx-auto mb-6 p-4 rounded-2xl bg-amber-950/80 border border-amber-500/50 shadow-xl flex items-center justify-between gap-3 text-left animate-shake">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-white">Validation Notice</h4>
                <p className="text-xs text-amber-200 mt-0.5">{validationWarning}</p>
              </div>
            </div>
            <button
              onClick={() => setValidationWarning(null)}
              className="px-3 py-1 text-xs text-amber-300 hover:text-white"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* API Error Notification Banner */}
        {apiError && (
          <div className="max-w-4xl mx-auto mb-6 p-4 rounded-2xl bg-rose-950/80 border border-rose-500/50 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-white">Voice Speak Model API Notice</h4>
                <p className="text-xs text-rose-200 mt-0.5 leading-relaxed">{apiError}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
              <button
                onClick={generateAndPlaySpeech}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
              <button
                onClick={onOpenApiKeyModal}
                className="px-3 py-1.5 rounded-xl bg-slate-900 text-slate-200 hover:text-white border border-white/10 text-xs font-semibold"
              >
                API Settings
              </button>
            </div>
          </div>
        )}

        {/* MAIN STUDIO CONTAINER */}
        <div className="glass-panel rounded-3xl p-6 sm:p-9 border border-white/15 shadow-2xl relative">
          
          {/* Top Control Bar: Voice Selector & Reference Match Lock */}
          <div className="flex flex-wrap items-center justify-between pb-6 border-b border-white/10 gap-4">
            
            {/* Voice Dropdown / Selector */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {lang === 'en' ? 'Voice Persona:' : 'स्वर पात्र:'}
              </span>

              <div className="relative">
                <select
                  value={selectedVoiceId}
                  onChange={(e) => {
                    if (audioRef.current) audioRef.current.pause();
                    setIsPlaying(false);
                    setSelectedVoiceId(e.target.value);
                  }}
                  className="bg-[#0b0f19] text-xs sm:text-sm font-semibold text-white pl-3.5 pr-8 py-2.5 rounded-xl border border-white/15 focus:outline-none focus:border-orange-500 appearance-none cursor-pointer"
                >
                  <optgroup label="Realistic Indian Male Voices (Prioritized)">
                    {VOICE_OPTIONS.filter((v) => v.gender === 'male').map((voice) => (
                      <option key={voice.id} value={voice.id}>
                        {voice.name} ({voice.hindiName}) {voice.isReferenceMatched ? '★ Matched' : ''}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Indian Female Voice Options">
                    {VOICE_OPTIONS.filter((v) => v.gender === 'female').map((voice) => (
                      <option key={voice.id} value={voice.id}>
                        {voice.name} ({voice.hindiName})
                      </option>
                    ))}
                  </optgroup>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-3 pointer-events-none" />
              </div>

              <span className={`hidden sm:inline-flex text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
                currentVoice.isReferenceMatched 
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/30' 
                  : 'bg-slate-800 text-slate-300 border-white/10'
              }`}>
                {currentVoice.badge}
              </span>
            </div>

            {/* Model & Reference Status Bar */}
            <div className="flex items-center gap-2.5">
              <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-slate-300">
                <Radio className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-mono">{activeModelName}</span>
                {generationLatency && (
                  <span className="text-emerald-400 font-mono font-bold">• {generationLatency}ms</span>
                )}
              </div>

              <button
                onClick={() => setIsReferenceLocked(!isReferenceLocked)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  isReferenceLocked
                    ? 'bg-orange-500/20 text-orange-300 border-orange-500/50 shadow-md shadow-orange-500/10'
                    : 'bg-slate-900 text-slate-400 border-white/10'
                }`}
                title="When locked, voice engine adheres to uploaded video acoustic parameters"
              >
                <Lock className={`w-3.5 h-3.5 ${isReferenceLocked ? 'text-orange-400' : 'text-slate-500'}`} />
                <span>
                  {isReferenceLocked ? 'Reference Lock: ACTIVE' : 'Manual Tuning Mode'}
                </span>
              </button>

              <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-black/40 px-3 py-1.5 rounded-xl border border-white/5">
                <Globe className="w-3.5 h-3.5 text-orange-400" />
                <span>{detectedLang === 'hi' ? 'Hindi / देवनागरी' : 'Indian English'}</span>
              </div>
            </div>
          </div>

          {/* Main Text Input Area - Direct Binding */}
          <div className="relative rounded-2xl bg-[#06080e] p-4 sm:p-5 border border-white/10 focus-within:border-orange-500/60 transition-colors my-6 shadow-inner">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2 pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-orange-400" />
                <span className="font-semibold text-white text-sm">
                  {lang === 'en' ? 'Type or Paste Any Text (Input Field):' : 'यहाँ अपना टेक्स्ट टाइप या पेस्ट करें:'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                {textInput.length > 0 && (
                  <button
                    onClick={handleClearText}
                    className="hover:text-rose-400 text-slate-400 flex items-center gap-1 text-[11px] transition-colors"
                    title="Clear input"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                )}
                <button
                  onClick={handleCopyText}
                  disabled={!textInput.trim()}
                  className="hover:text-white text-slate-400 flex items-center gap-1 text-[11px] transition-colors disabled:opacity-40"
                >
                  {copiedText ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedText ? 'Copied' : 'Copy'}</span>
                </button>
                <span className="font-mono text-slate-500">|</span>
                <span className="font-mono text-amber-300 font-bold">{textInput.length} characters</span>
              </div>
            </div>

            <textarea
              value={textInput}
              onChange={handleTextChange}
              rows={5}
              placeholder="Type or paste any Hindi or English text here... (e.g. 'Hello, this is a test sentence for Voice Speak AI.' or 'नमस्ते, यह एक नया वाक्य है।') Voice Speak will speak ONLY this exact text word for word."
              className="w-full bg-transparent text-white font-hindi text-base sm:text-lg focus:outline-none resize-none placeholder-slate-600 leading-relaxed font-normal"
            />

            {/* Micro-Features Strip */}
            <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-1.5 cursor-pointer hover:text-white transition-colors">
                  <input
                    type="checkbox"
                    checked={enableNaturalBreaths}
                    onChange={(e) => setEnableNaturalBreaths(e.target.checked)}
                    className="accent-orange-500 w-3.5 h-3.5 rounded"
                  />
                  <Wind className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Natural Human Breath Injections</span>
                </label>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Direct user input connection (no demo text injection)</span>
              </div>
            </div>
          </div>

          {/* VERIFICATION CARD: Displays the EXACT text being sent to Voice Speak API */}
          <div className="rounded-2xl bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-transparent border border-orange-500/30 p-4 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                {lang === 'en' ? 'Exact Text Sent to Voice Speak API:' : 'API को भेजा जाने वाला सटीक टेक्स्ट:'}
              </span>
              <span className="font-mono text-xs text-slate-300">
                {textInput.trim() ? (
                  <span className="text-emerald-400 font-bold">
                    {textInput.trim().split(/\s+/).filter(Boolean).length} words • {textInput.trim().length} chars
                  </span>
                ) : (
                  <span className="text-slate-500 italic">0 words (Waiting for input)</span>
                )}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#06080e] border border-white/10 font-hindi text-sm sm:text-base text-white break-words min-h-[50px] flex items-center select-all">
              {textInput.trim() ? (
                <span className="text-amber-100 font-medium">"{textInput.trim()}"</span>
              ) : (
                <span className="text-slate-500 italic text-xs">
                  Type or paste your text above. The exact text will appear here and will be spoken word for word.
                </span>
              )}
            </div>
          </div>

          {/* Sound Wave Visualizer Bar */}
          <div className="rounded-2xl bg-[#06080e]/90 p-3 sm:p-4 border border-white/10 mb-6">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2 px-1">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${
                  isGenerating 
                    ? 'bg-amber-400 animate-spin'
                    : isPlaying && !isPaused 
                    ? 'bg-orange-500 animate-ping' 
                    : isPaused 
                    ? 'bg-amber-400' 
                    : 'bg-slate-600'
                }`} />
                <span className="font-medium text-slate-300">
                  {isGenerating
                    ? 'Calling Voice Speak AI Neural Model (generating exact speech)...'
                    : isPlaying 
                    ? isPaused ? 'Voice Playback Paused' : 'Voice Speak Model Audio Active'
                    : 'Acoustic Visualizer Idle (Ready to Speak)'}
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="text-slate-400">
                  {formatTime(currentTimeSec)} / {formatTime(totalTimeSec)}
                </span>
                <span className="text-orange-400 font-bold">{Math.round(progressPercent)}%</span>
              </div>
            </div>

            <AudioVisualizer
              isPlaying={isPlaying && !isPaused}
              frequencyData={frequencyData}
              progressPercent={progressPercent}
              accentColor="orange"
              height={48}
            />
          </div>

          {/* Precision Voice Controls (Speed, Pitch, Depth, Emotion) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-2xl bg-slate-900/50 border border-white/10 mb-6">
            
            {/* Speed Control */}
            <div>
              <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                <span>{lang === 'en' ? 'Pacing / Speed:' : 'वाणी गति:'}</span>
                <span className="font-mono text-orange-400 font-bold">{speed}x</span>
              </div>
              <input
                type="range"
                min="0.6"
                max="1.6"
                step="0.05"
                value={speed}
                onChange={(e) => setSpeed(parseFloat(e.target.value))}
                className="w-full accent-orange-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                <span>0.6x</span>
                <span>1.0x (Ref)</span>
                <span>1.6x</span>
              </div>
            </div>

            {/* Pitch Baritone Control */}
            <div>
              <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                <span>{lang === 'en' ? 'Baritone Pitch (F0):' : 'पिच (गंभीरता):'}</span>
                <span className="font-mono text-cyan-400 font-bold">
                  {pitch < 0.95 ? 'Deep Baritone' : pitch > 1.05 ? 'High' : 'Neutral'}
                </span>
              </div>
              <input
                type="range"
                min="0.75"
                max="1.3"
                step="0.03"
                value={pitch}
                onChange={(e) => setPitch(parseFloat(e.target.value))}
                className="w-full accent-cyan-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                <span>108Hz (Deep)</span>
                <span>Neutral</span>
                <span>Higher</span>
              </div>
            </div>

            {/* Chest Depth / Formant Resonance */}
            <div>
              <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                <span>{lang === 'en' ? 'Chest Depth:' : 'गहराई (चेस्ट रेजोनेंस):'}</span>
                <span className="font-mono text-amber-400 font-bold">{depth}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                step="5"
                value={depth}
                onChange={(e) => setDepth(parseInt(e.target.value))}
                className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                <span>Light</span>
                <span>Warm</span>
                <span>Rich (Ref)</span>
              </div>
            </div>

            {/* Emotion / Tone Selector */}
            <div>
              <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                <span>{lang === 'en' ? 'Emotion & Cadence:' : 'भाव रस:'}</span>
              </div>
              <select
                value={emotion}
                onChange={(e) => setEmotion(e.target.value as EmotionType)}
                className="w-full bg-[#06080e] text-xs text-orange-300 border border-white/15 rounded-xl p-2.5 focus:outline-none focus:border-orange-500"
              >
                <option value="Deep Narrative">Deep Narrative / Storyteller</option>
                <option value="Authoritative / News">Authoritative / National News</option>
                <option value="Warm Storyteller">Warm & Empathetic</option>
                <option value="Inspiring / Energetic">Inspiring / Tech Podcast</option>
                <option value="Calm / Conversational">Calm / Conversational</option>
                <option value="Serious & Formal">Serious & Corporate</option>
              </select>
            </div>
          </div>

          {/* Action Toolbar: Generate Voice / Play / Pause / Regenerate / Download MP3 */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            
            {/* Playback Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {/* PRIMARY GENERATE / PLAY BUTTON DIRECTLY CONNECTED TO INPUT */}
              <button
                onClick={handleGenerateVoice}
                disabled={isGenerating}
                className={`px-7 py-3.5 rounded-xl font-bold text-sm flex items-center gap-2.5 transition-all shadow-xl ${
                  isGenerating
                    ? 'bg-orange-600/50 text-white cursor-wait'
                    : isPlaying && !isPaused
                    ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-amber-600/30'
                    : 'bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-400 hover:to-amber-500 text-white shadow-orange-500/25 hover:-translate-y-0.5'
                }`}
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Generating Newly Entered Text...</span>
                  </>
                ) : isPlaying && !isPaused ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    <span>{lang === 'en' ? 'Pause Audio' : 'विराम'}</span>
                  </>
                ) : isPlaying && isPaused ? (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>{lang === 'en' ? 'Resume Speech' : 'पुनः जारी रखें'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>
                      {lastResult && lastGeneratedText === textInput.trim()
                        ? (lang === 'en' ? 'Play Generated Speech' : 'सुनाएँ')
                        : (lang === 'en' ? 'Generate Voice' : 'वाणी उत्पन्न करें')}
                    </span>
                  </>
                )}
              </button>

              {/* Force Regenerate Button */}
              <button
                onClick={handleRegenerate}
                disabled={isGenerating || !textInput.trim()}
                className="px-4 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-white/10 hover:border-orange-500/30 transition-all flex items-center gap-1.5 disabled:opacity-50"
                title="Regenerate Voice Speak audio with current text"
              >
                <RotateCcw className={`w-4 h-4 text-orange-400 ${isGenerating ? 'animate-spin' : ''}`} />
                <span>{lang === 'en' ? 'Regenerate Voice' : 'पुनः बनाएं'}</span>
              </button>

              {/* Download MP3 Button */}
              <button
                onClick={handleDownloadMp3}
                disabled={isDownloadingMp3 || isGenerating || !textInput.trim()}
                className={`px-5 py-3.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 ${
                  downloadSuccess
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-md shadow-emerald-500/10'
                    : 'bg-slate-900 hover:bg-slate-800 text-white border-white/10 hover:border-orange-500/30 disabled:opacity-50'
                }`}
              >
                {isDownloadingMp3 ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-orange-400 border-t-transparent rounded-full animate-spin" />
                    <span>Encoding MP3...</span>
                  </>
                ) : downloadSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">MP3 Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 text-orange-400" />
                    <span>Download MP3</span>
                  </>
                )}
              </button>
            </div>

            {/* Model Security & API Badge */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Exact Text Voice Mode</span>
              </div>
              <button
                onClick={onOpenApiKeyModal}
                className="text-xs font-semibold text-orange-400 hover:text-orange-300 underline underline-offset-4 flex items-center gap-1"
              >
                <span>Voice Speak Settings</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
