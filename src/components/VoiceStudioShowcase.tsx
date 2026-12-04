import React, { useState } from 'react';
import { 
  Play, Square, Download, Copy, Check, Sparkles, Code2, 
  Sliders, Mic, AudioWaveform, Terminal
} from 'lucide-react';
import { VOICE_PERSONAS, PRESET_SCRIPTS } from '../data/voices';
import { AudioVisualizer } from './AudioVisualizer';
import { audioEngine } from '../utils/audioEngine';

interface VoiceStudioShowcaseProps {
  onOpenApiKeyModal: () => void;
  lang: 'en' | 'hi';
}

export const VoiceStudioShowcase: React.FC<VoiceStudioShowcaseProps> = ({
  onOpenApiKeyModal,
  lang,
}) => {
  const [activeTab, setActiveTab] = useState<'studio' | 'api' | 'clone' | 'phonetics'>('studio');
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>('aarav');
  const [textInput, setTextInput] = useState<string>(PRESET_SCRIPTS[0].text);
  const [speed, setSpeed] = useState<number>(1.0);
  const [pitch, setPitch] = useState<number>(1.0);
  const [emotionRasa, setEmotionRasa] = useState<string>('वीर (Authoritative)');
  const [stability, setStability] = useState<number>(75);
  
  // Playback state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [frequencyData, setFrequencyData] = useState<number[]>([]);
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [activeApiLang, setActiveApiLang] = useState<'python' | 'node' | 'curl' | 'websocket'>('python');
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  // Voice clone simulator state
  const [cloneRecording, setCloneRecording] = useState<boolean>(false);
  const [cloneProgress, setCloneProgress] = useState<number>(0);
  const [isClonedReady, setIsClonedReady] = useState<boolean>(false);

  const currentVoice = VOICE_PERSONAS.find((v) => v.id === selectedVoiceId) || VOICE_PERSONAS[0];

  const handlePlayToggle = () => {
    if (isPlaying) {
      audioEngine.stop();
      setIsPlaying(false);
      setProgressPercent(0);
    } else {
      setIsPlaying(true);
      setProgressPercent(0);

      // Pitch calculation
      const basePitch = currentVoice.gender === 'male' ? 0.95 : 1.15;
      const combinedPitch = basePitch * pitch;

      audioEngine.speak(textInput, {
        voiceId: selectedVoiceId,
        gender: currentVoice.gender,
        speed,
        pitch: combinedPitch,
        onStart: () => setIsPlaying(true),
        onEnd: () => {
          setIsPlaying(false);
          setProgressPercent(100);
          setTimeout(() => setProgressPercent(0), 400);
        },
        onProgress: (charIndex, total) => {
          setProgressPercent(Math.min(100, Math.floor((charIndex / total) * 100)));
        },
        onFrequencyData: (data) => {
          setFrequencyData(data);
        },
      });
    }
  };

  const handleScriptSelect = (scriptId: string) => {
    const script = PRESET_SCRIPTS.find((s) => s.id === scriptId);
    if (script) {
      if (isPlaying) audioEngine.stop();
      setIsPlaying(false);
      setTextInput(script.text);
      setSelectedVoiceId(script.recommendedVoiceId);
      setEmotionRasa(script.emotion);
    }
  };

  const handleInsertSSML = (tag: string) => {
    setTextInput((prev) => prev + ` ${tag} `);
  };

  const handleDownloadWav = () => {
    const blob = audioEngine.generateAudioDownload(textInput, currentVoice.name);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dhwani-${currentVoice.id}-${Date.now()}.wav`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  const handleSimulateVoiceClone = () => {
    setCloneRecording(true);
    setCloneProgress(0);
    const interval = setInterval(() => {
      setCloneProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setCloneRecording(false);
          setIsClonedReady(true);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  // Voice Speak API Code Snippets with provided API key and model
  const codeSnippets = {
    python: `# Voice Speak AI - Python Integration
import requests
import json
import base64
import os

API_KEY = os.environ["VOICE_SPEAK_API_KEY"]
URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-tts:generateContent"

payload = {
    "contents": [{
        "parts": [{
            "text": """[Voice Direction: Authentic Indian accent, non-robotic, deep resonance, natural pauses]
${textInput.replace(/"/g, '\\"')}"""
        }]
    }],
    "generationConfig": {
        "responseModalities": ["AUDIO"],
        "speechConfig": {
            "voiceConfig": {
                "prebuiltVoiceConfig": {
                    "voiceName": "${currentVoice.gender === 'female' ? 'Aoede' : 'Fenrir'}"
                }
            }
        }
    }
}

response = requests.post(
    URL,
    headers={"x-goog-api-key": API_KEY, "Content-Type": "application/json"},
    json=payload
)

data = response.json()
audio_base64 = data["candidates"][0]["content"]["parts"][0]["inlineData"]["data"]

with open("voice_speak_output.wav", "wb") as f:
    f.write(base64.b64decode(audio_base64))
print("Voice Speak speech generated successfully!")`,

    node: `// Voice Speak AI - Node.js / TypeScript Integration
import fs from 'fs';

const API_KEY = process.env.VOICE_SPEAK_API_KEY;
const URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-tts:generateContent";

async function generateVoiceSpeak() {
  const response = await fetch(URL, {
    method: "POST",
    headers: {
      "x-goog-api-key": API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [{
        parts: [{
          text: "[Voice Direction: Natural Indian male/female voice, deep warm chest resonance, authentic cadence]\\n${textInput.replace(/"/g, '\\"')}"
        }]
      }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: "${currentVoice.gender === 'female' ? 'Aoede' : 'Fenrir'}"
            }
          }
        }
      }
    })
  });

  const data = await response.json();
  const audioBase64 = data.candidates[0].content.parts[0].inlineData.data;
  const buffer = Buffer.from(audioBase64, 'base64');
  
  await fs.promises.writeFile('voice_speak_output.wav', buffer);
  console.log('Voice Speak audio saved to voice_speak_output.wav');
}

generateVoiceSpeak();`,

    curl: `# Voice Speak AI - cURL Direct Request
curl -X POST "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-tts:generateContent" \\
  -H "x-goog-api-key: $VOICE_SPEAK_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "contents": [{
      "parts": [{
        "text": "[Voice Direction: Authentic Indian accent]\\n${textInput.slice(0, 70).replace(/"/g, '\\"')}..."
      }]
    }],
    "generationConfig": {
      "responseModalities": ["AUDIO"],
      "speechConfig": {
        "voiceConfig": {
          "prebuiltVoiceConfig": {
            "voiceName": "${currentVoice.gender === 'female' ? 'Aoede' : 'Fenrir'}"
          }
        }
      }
    }
  }' \\
  --output voice_speak_response.json`,

    websocket: `// Voice Speak Backend Endpoint Proxy (/api/generate-speech)
const response = await fetch('/api/generate-speech', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    text: "${textInput.slice(0, 45).replace(/"/g, '\\"')}",
    voice: "${currentVoice.gender === 'female' ? 'Aoede' : 'Fenrir'}",
    gender: "${currentVoice.gender}",
    speed: ${speed},
    pitch: ${pitch},
    depth: 92,
    emotion: "${emotionRasa.split(' ')[0]}"
  })
});

const { audioBase64, mimeType } = await response.json();
const audio = new Audio("data:" + mimeType + ";base64," + audioBase64);
audio.play();`,
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="studio" className="py-20 md:py-28 relative scroll-mt-20">
      {/* Background glow highlights */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-orange-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-3">
            <Sliders className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Interactive Playground' : 'इंटरएक्टिव ध्वनि प्रयोगशाला'}</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-4">
            {lang === 'en' ? (
              <>
                Test the Model. <span className="text-gradient-saffron">Speak in Hindi.</span>
              </>
            ) : (
              <>
                मॉडल का परीक्षण करें। <span className="text-gradient-saffron">जीवंत हिंदी वाणी।</span>
              </>
            )}
          </h2>
          <p className="text-base text-slate-300">
            {lang === 'en'
              ? 'Select an authentic Hindi voice persona, adjust pitch and emotional Rasas, or test raw developer code.'
              : 'प्रामाणिक हिंदी स्वर चुनें, गति और भाव रस नियंत्रित करें, अथवा डेवलपर API कोड का परीक्षण करें।'}
          </p>

          {/* Studio Navigation Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8 p-1.5 rounded-2xl bg-slate-900/90 border border-white/10 max-w-xl mx-auto backdrop-blur-md">
            <button
              onClick={() => setActiveTab('studio')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'studio'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <AudioWaveform className="w-4 h-4" />
              <span>{lang === 'en' ? 'Voice Studio' : 'ध्वनि स्टूडियो'}</span>
            </button>

            <button
              onClick={() => setActiveTab('api')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'api'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>{lang === 'en' ? 'Developer API' : 'डेवलपर API'}</span>
            </button>

            <button
              onClick={() => setActiveTab('clone')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'clone'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>{lang === 'en' ? 'Voice Clone Lab' : 'स्वर क्लोनिंग'}</span>
            </button>

            <button
              onClick={() => setActiveTab('phonetics')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'phonetics'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{lang === 'en' ? 'Nukta Engine' : 'नुक्ता विश्लेषण'}</span>
            </button>
          </div>
        </div>

        {/* TAB 1: INTERACTIVE VOICE STUDIO */}
        {activeTab === 'studio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-6xl mx-auto">
            {/* Left Sidebar: Voice Persona Selector */}
            <div className="lg:col-span-4 glass-panel rounded-2xl p-5 border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-sm text-white uppercase tracking-wider flex items-center gap-1.5">
                    <span>{lang === 'en' ? 'Voice Personas' : 'हिंदी स्वर पात्र'}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 font-mono">
                      6 Active
                    </span>
                  </h3>
                  <span className="text-[11px] text-slate-400 font-mono">48 kHz</span>
                </div>

                <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                  {VOICE_PERSONAS.map((voice) => {
                    const isSelected = selectedVoiceId === voice.id;
                    return (
                      <div
                        key={voice.id}
                        onClick={() => {
                          if (isPlaying) audioEngine.stop();
                          setIsPlaying(false);
                          setSelectedVoiceId(voice.id);
                        }}
                        className={`p-3 rounded-xl cursor-pointer border transition-all ${
                          isSelected
                            ? 'bg-orange-500/15 border-orange-500/50 shadow-md shadow-orange-500/10'
                            : 'bg-slate-900/40 border-white/5 hover:border-white/15'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold bg-gradient-to-br ${voice.avatarColor} text-white shadow-sm`}
                            >
                              {voice.name[0]}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-sm text-white">{voice.name}</span>
                                <span className="font-hindi text-xs text-orange-400">
                                  ({voice.hindiName})
                                </span>
                              </div>
                              <span className="text-[10px] text-slate-400 block -mt-0.5">
                                {voice.category}
                              </span>
                            </div>
                          </div>
                          <span
                            className={`text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded border ${voice.avatarBg}`}
                          >
                            {voice.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 line-clamp-2 mt-1">
                          {voice.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Dialect Information Footer */}
              <div className="mt-4 pt-3 border-t border-white/10 text-[11px] text-slate-400 flex items-center justify-between">
                <span>Active Dialect:</span>
                <span className="font-semibold text-amber-300 font-hindi">
                  {currentVoice.dialect}
                </span>
              </div>
            </div>

            {/* Right Main Studio Area */}
            <div className="lg:col-span-8 glass-panel rounded-2xl p-6 sm:p-7 border border-white/10 flex flex-col justify-between">
              <div>
                {/* Script Presets Quick Selector */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      {lang === 'en' ? 'Preset Scenarios:' : 'पूर्वनिर्धारित प्रसंग:'}
                    </span>
                    <span className="text-[11px] text-slate-400">Click to load script</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_SCRIPTS.map((script) => (
                      <button
                        key={script.id}
                        onClick={() => handleScriptSelect(script.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs transition-colors border ${
                          textInput === script.text
                            ? 'bg-orange-500/20 text-orange-300 border-orange-500/40 font-medium'
                            : 'bg-slate-900/60 text-slate-400 hover:text-white border-white/5'
                        }`}
                      >
                        {script.title}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Devanagari Hindi Text Input Area */}
                <div className="relative rounded-xl bg-[#06080e] p-4 border border-white/10 mb-4 focus-within:border-orange-500/50 transition-colors">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-orange-400">
                        {lang === 'en' ? 'Enter Hindi or Hinglish Text' : 'हिंदी या हिंग्लिश पाठ लिखें'}
                      </span>
                      <span className="text-slate-600">|</span>
                      <span className="font-hindi text-slate-400">यूनिकोड देवनागरी समर्थित</span>
                    </div>
                    <span className="font-mono text-slate-400">{textInput.length} chars</span>
                  </div>

                  <textarea
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    rows={4}
                    className="w-full bg-transparent text-slate-100 font-hindi text-base sm:text-lg focus:outline-none resize-none placeholder-slate-600 leading-relaxed"
                    placeholder="यहाँ हिंदी में कुछ भी लिखें या बोलें..."
                  />

                  {/* SSML Helper Tag Injectors */}
                  <div className="pt-2 border-t border-white/5 flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="text-slate-500 mr-1">SSML:</span>
                    <button
                      onClick={() => handleInsertSSML('<break time="300ms"/>')}
                      className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono"
                    >
                      + 300ms Pause
                    </button>
                    <button
                      onClick={() => handleInsertSSML('<emphasis level="strong">')}
                      className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono"
                    >
                      + Emphasis
                    </button>
                    <button
                      onClick={() => handleInsertSSML('<whisper>')}
                      className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono"
                    >
                      + Whisper
                    </button>
                  </div>
                </div>

                {/* Audio Waveform Display */}
                <div className="rounded-xl bg-[#06080e]/80 p-3 border border-white/5 mb-5">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1 px-1">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-orange-500 animate-ping' : 'bg-slate-600'}`} />
                      <span className="font-medium text-slate-300">
                        {isPlaying ? 'Synthesizing Neural Waveform...' : 'Waveform Idle (Ready to Speak)'}
                      </span>
                    </div>
                    <span className="font-mono text-amber-400">{progressPercent}%</span>
                  </div>
                  <AudioVisualizer
                    isPlaying={isPlaying}
                    frequencyData={frequencyData}
                    progressPercent={progressPercent}
                    accentColor="orange"
                    height={46}
                  />
                </div>

                {/* Fine-Tuning Controls: Sliders for Speed, Pitch, Rasa Emotion & Stability */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 p-4 rounded-xl bg-slate-900/40 border border-white/5">
                  {/* Speed */}
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
                      <span>{lang === 'en' ? 'Pacing / Speed:' : 'वाणी गति:'}</span>
                      <span className="font-mono text-orange-400 font-bold">{speed}x</span>
                    </div>
                    <input
                      type="range"
                      min="0.75"
                      max="1.5"
                      step="0.05"
                      value={speed}
                      onChange={(e) => setSpeed(parseFloat(e.target.value))}
                      className="w-full accent-orange-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                      <span>0.75x</span>
                      <span>1.0x</span>
                      <span>1.5x</span>
                    </div>
                  </div>

                  {/* Pitch Contour */}
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
                      <span>{lang === 'en' ? 'Pitch Contour:' : 'स्वर तीखापन:'}</span>
                      <span className="font-mono text-cyan-400 font-bold">
                        {pitch === 1.0 ? 'Natural' : `${pitch > 1 ? '+' : ''}${Math.round((pitch - 1) * 100)}%`}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0.8"
                      max="1.2"
                      step="0.05"
                      value={pitch}
                      onChange={(e) => setPitch(parseFloat(e.target.value))}
                      className="w-full accent-cyan-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                      <span>Deep</span>
                      <span>Neutral</span>
                      <span>High</span>
                    </div>
                  </div>

                  {/* Stability & Warmth */}
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
                      <span>{lang === 'en' ? 'Stability:' : 'स्थिरता:'}</span>
                      <span className="font-mono text-emerald-400 font-bold">{stability}%</span>
                    </div>
                    <input
                      type="range"
                      min="40"
                      max="100"
                      step="5"
                      value={stability}
                      onChange={(e) => setStability(parseInt(e.target.value))}
                      className="w-full accent-emerald-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                      <span>Dynamic</span>
                      <span>Balanced</span>
                      <span>Stable</span>
                    </div>
                  </div>

                  {/* Rasa Emotion */}
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
                      <span>{lang === 'en' ? 'Navarasa Emotion:' : 'नवरस अभिव्यक्ति:'}</span>
                    </div>
                    <select
                      value={emotionRasa}
                      onChange={(e) => setEmotionRasa(e.target.value)}
                      className="w-full bg-[#070a12] text-xs text-orange-300 border border-white/10 rounded-lg p-2 focus:outline-none focus:border-orange-500"
                    >
                      <option value="वीर (Authoritative)">वीर (Authoritative / Heroic)</option>
                      <option value="श्रृंगार (Lyrical Romance)">श्रृंगार (Lyrical / Romantic)</option>
                      <option value="शान्त (Peaceful Serene)">शान्त (Peaceful / Meditative)</option>
                      <option value="हास्य (Humorous & Casual)">हास्य (Humorous / Upbeat)</option>
                      <option value="करुण (Empathetic / Sorrow)">करुण (Empathetic / Gentle)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Main Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePlayToggle}
                    className={`px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2.5 transition-all shadow-xl ${
                      isPlaying
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30'
                        : 'bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-400 hover:to-amber-500 text-white shadow-orange-500/30 hover:-translate-y-0.5'
                    }`}
                  >
                    {isPlaying ? (
                      <>
                        <Square className="w-4 h-4 fill-current" />
                        <span>{lang === 'en' ? 'Stop Speech' : 'वाणी रोकें'}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" />
                        <span>{lang === 'en' ? 'Generate & Speak' : 'बोलकर सुनाएँ'}</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleDownloadWav}
                    className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-white/10 hover:border-orange-500/30 transition-all flex items-center gap-2"
                    title="Download 48kHz WAV file"
                  >
                    {downloadSuccess ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400">Downloaded WAV</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 text-orange-400" />
                        <span>Export WAV (48kHz)</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={onOpenApiKeyModal}
                    className="text-xs font-semibold text-orange-400 hover:text-orange-300 underline underline-offset-4"
                  >
                    Integrate in your App →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DEVELOPER API SANDBOX */}
        {activeTab === 'api' && (
          <div className="max-w-5xl mx-auto glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-orange-400">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white">Voice Speak AI Neural Model SDK</h3>
                  <p className="text-xs text-slate-400">
                    Production-grade Indian Hindi & English speech synthesis with authentic human cadence and sub-120ms edge latency.
                  </p>
                </div>
              </div>

              {/* Language Selector */}
              <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-white/10 text-xs">
                {(['python', 'node', 'curl', 'websocket'] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setActiveApiLang(l)}
                    className={`px-3 py-1.5 rounded-lg font-mono font-medium transition-colors ${
                      activeApiLang === l
                        ? 'bg-orange-500 text-white font-bold shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {l === 'python'
                      ? 'Python'
                      : l === 'node'
                      ? 'TypeScript'
                      : l === 'curl'
                      ? 'cURL'
                      : 'WebSocket'}
                  </button>
                ))}
              </div>
            </div>

            {/* Code Box */}
            <div className="relative mt-6 rounded-xl bg-[#06080e] border border-white/10 p-5 font-mono text-xs sm:text-sm text-slate-200 overflow-x-auto">
              <button
                onClick={() => copyToClipboard(codeSnippets[activeApiLang])}
                className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 flex items-center gap-1.5 border border-white/10 transition-colors"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Snippet</span>
                  </>
                )}
              </button>
              <pre className="text-amber-100/90 leading-relaxed">
                {codeSnippets[activeApiLang]}
              </pre>
            </div>

            {/* Response Benchmark Card */}
            <div className="mt-6 p-4 rounded-xl bg-slate-900/60 border border-white/5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-slate-300 font-mono">
                  HTTP/2 200 OK | Content-Type: audio/wav | Size: 184 KB
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="text-emerald-400">TTFA: 118ms</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-400">Server: ap-south-1 (Mumbai)</span>
                <button
                  onClick={onOpenApiKeyModal}
                  className="px-3 py-1.5 rounded-lg bg-orange-500 text-white font-bold hover:bg-orange-400 transition-colors"
                >
                  Generate Free Key →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: VOICE CLONING LAB */}
        {activeTab === 'clone' && (
          <div className="max-w-4xl mx-auto glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 mx-auto mb-4">
              <Mic className="w-8 h-8" />
            </div>
            <h3 className="font-display font-bold text-2xl text-white mb-2">
              Hindi Voice Cloning with 30s Audio
            </h3>
            <p className="text-sm text-slate-300 max-w-xl mx-auto mb-8">
              Capture unique Indian timbre, dialects (Awadhi, Bhojpuri, Marwari), and vocal texture. Our few-shot diffusion model replicates pitch contours with studio precision.
            </p>

            <div className="p-8 rounded-2xl bg-[#06080e] border border-dashed border-orange-500/40 max-w-lg mx-auto mb-6">
              {cloneRecording ? (
                <div>
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
                    <span className="text-xs font-bold text-rose-400">
                      Analyzing Devanagari Phonemes & Timbre...
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden mb-2">
                    <div
                      className="bg-gradient-to-r from-orange-500 to-amber-500 h-full transition-all duration-200"
                      style={{ width: `${cloneProgress}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-slate-400">{cloneProgress}% processed</span>
                </div>
              ) : isClonedReady ? (
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-white text-base">Custom Voice Profile Ready!</h4>
                  <p className="text-xs text-slate-300">
                    Voice ID: <code className="text-amber-300 font-mono">custom_voice_mumbai_77</code>
                  </p>
                  <button
                    onClick={() => {
                      setIsClonedReady(false);
                      setActiveTab('studio');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-bold text-xs"
                  >
                    Test in Voice Studio →
                  </button>
                </div>
              ) : (
                <div>
                  <p className="text-xs text-slate-300 mb-4">
                    Upload or record a 15–30 second Hindi audio sample (WAV, MP3, or M4A).
                  </p>
                  <button
                    onClick={handleSimulateVoiceClone}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-semibold text-xs shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 mx-auto"
                  >
                    <Mic className="w-4 h-4" />
                    <span>Record / Simulate Voice Clone</span>
                  </button>
                </div>
              )}
            </div>
            <p className="text-[11px] text-slate-500">
              * Voice cloning requires explicit authorization and consent under India DPDP Act.
            </p>
          </div>
        )}

        {/* TAB 4: DEVANAGARI & HINGLISH NUKTA ENGINE */}
        {activeTab === 'phonetics' && (
          <div className="max-w-4xl mx-auto glass-panel rounded-2xl p-6 sm:p-8 border border-white/10">
            <div className="text-center max-w-xl mx-auto mb-8">
              <h3 className="font-display font-bold text-2xl text-white mb-2">
                Devanagari Phoneme & Nukta Resolver
              </h3>
              <p className="text-xs text-slate-300">
                How Dhwani solves the infamous pronunciation traps in Indic NLP.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-white font-hindi">ज़ (za) vs ज (ja)</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">
                    99.9% Accuracy
                  </span>
                </div>
                <p className="text-xs text-slate-300 mb-2">
                  Standard TTS pronounces "ज़िन्दगी" as harsh "जिंदगी". Dhwani articulates the voiced alveolar fricative [z] naturally.
                </p>
                <div className="p-2 rounded bg-black/40 text-[11px] font-mono text-orange-300">
                  Input: "ज़रा इंतज़ार कीजिए" → IPA: [zəɾaː ɪntəzaːɾ kiːd͡ʒɪje]
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-white font-hindi">फ़ (fa) vs फ (pha)</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">
                    99.8% Accuracy
                  </span>
                </div>
                <p className="text-xs text-slate-300 mb-2">
                  Dhwani differentiates the labiodental fricative [f] in "फ़र्क" from the aspirated bilabial plosive [pʰ] in "फल".
                </p>
                <div className="p-2 rounded bg-black/40 text-[11px] font-mono text-cyan-300">
                  Input: "फ़लसफ़ा" → IPA: [fəlsəfaː] (Not pʰəlsəpʰaː)
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-white font-hindi">ड़ (ṛa) & ढ़ (ṛha) Retroflexes</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">
                    99.7% Accuracy
                  </span>
                </div>
                <p className="text-xs text-slate-300 mb-2">
                  Flawless retroflex flap acoustics in words like "लड़की", "पेड़", "पढ़ाई" without synthetic clicking sounds.
                </p>
                <div className="p-2 rounded bg-black/40 text-[11px] font-mono text-purple-300">
                  Input: "अच्छी पढ़ाई" → IPA: [ət͡ʃʰiː pəɽʱaːiː]
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-white">Bilingual Hinglish Code-Switching</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">
                    Cross-Attention
                  </span>
                </div>
                <p className="text-xs text-slate-300 mb-2">
                  "Meeting 5 baje schedule kar do" blends Indian English cadence seamlessly with Hindi grammatical particles.
                </p>
                <div className="p-2 rounded bg-black/40 text-[11px] font-mono text-emerald-300">
                  Input: "App download karke try karo"
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
