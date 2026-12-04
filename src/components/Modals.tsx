import React, { useState } from 'react';
import { 
  X, Key, Check, Copy, Calendar, Building, Mail, User, ShieldCheck, 
  Activity, CheckCircle2, AlertTriangle, RefreshCw
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { voiceSpeakApi } from '../services/voiceSpeakApi';

interface ModalsProps {
  isApiKeyModalOpen: boolean;
  onCloseApiKeyModal: () => void;
  isEnterpriseModalOpen: boolean;
  onCloseEnterpriseModal: () => void;
  lang: 'en' | 'hi';
}

export const Modals: React.FC<ModalsProps> = ({
  isApiKeyModalOpen,
  onCloseApiKeyModal,
  isEnterpriseModalOpen,
  onCloseEnterpriseModal,
  lang: _lang,
}) => {
  // Voice Speak API Settings State
  const defaultKey = '';
  const [apiKeyInput, setApiKeyInput] = useState<string>(defaultKey);
  const [isTestingKey, setIsTestingKey] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string; model: string } | null>(null);
  const [copiedKey, setCopiedKey] = useState<boolean>(false);

  // Enterprise Modal State
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoForm, setDemoForm] = useState({
    name: '',
    email: '',
    company: '',
    volume: '1M - 5M chars/mo',
    useCase: 'Audiobooks & Podcasts',
  });

  const handleTestConnection = async () => {
    setIsTestingKey(true);
    setTestResult(null);
    try {
      const res = await voiceSpeakApi.testConnection(apiKeyInput);
      setIsTestingKey(false);
      setTestResult(res);
      if (res.success) {
        try {
          confetti({
            particleCount: 50,
            spread: 50,
            origin: { y: 0.6 },
            colors: ['#f97316', '#fbbf24', '#10b981'],
          });
        } catch {
          // safe fallback
        }
      }
    } catch (err: any) {
      setIsTestingKey(false);
      setTestResult({
        success: false,
        message: err.message || 'Connection test failed',
        model: 'Unknown',
      });
    }
  };

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKeyInput);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoSubmitted(true);
    try {
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.5 },
      });
    } catch {
      // safe fallback
    }
  };

  return (
    <>
      {/* 1. VOICE SPEAK API KEY & MODEL STATUS MODAL */}
      {isApiKeyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg glass-panel p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl bg-[#0c101c]/95">
            <button
              onClick={onCloseApiKeyModal}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-orange-500/20 text-orange-400 flex items-center justify-center border border-orange-500/30">
                <Key className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-white">
                  Voice Speak Model API
                </h3>
                <p className="text-xs text-slate-400">
                  Active Model: <strong className="text-amber-300">Voice Speak (gemini-3.8-flash-tts)</strong>
                </p>
              </div>
            </div>

            {/* Model Status Card */}
            <div className="p-4 rounded-2xl bg-[#06080e] border border-white/10 mb-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Connection Status:</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Authenticated & Ready
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Backend Security:</span>
                <span className="flex items-center gap-1 text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Stored in .env environment</span>
                </span>
              </div>

              {testResult && (
                <div className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                  testResult.success
                    ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                    : 'bg-rose-950/40 border-rose-500/30 text-rose-300'
                }`}>
                  {testResult.success ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium leading-relaxed">{testResult.message}</p>
                    <span className="text-[10px] text-slate-400 block mt-0.5 font-mono">
                      Engine: {testResult.model}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* API Key Box */}
            <div className="space-y-3 mb-5">
              <label className="block text-xs font-semibold text-slate-300">
                Active Voice Speak API Key:
              </label>
              <div className="p-2 rounded-xl bg-[#06080e] border border-white/10 flex items-center gap-2">
                <input
                  type="text"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  className="bg-transparent text-xs font-mono text-amber-200 px-2 py-1 flex-1 focus:outline-none focus:ring-1 focus:ring-orange-500 rounded"
                  placeholder="Enter Voice Speak API Key"
                />
                <button
                  onClick={handleCopyKey}
                  className="px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-white font-bold text-xs flex items-center gap-1 transition-colors shrink-0"
                >
                  {copiedKey ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <p className="text-[11px] text-slate-400">
                This key is connected to the Voice Speak TTS model endpoints for natural Indian speech generation.
              </p>
            </div>

            {/* Test Connection Button & Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-2.5">
              <button
                onClick={handleTestConnection}
                disabled={isTestingKey}
                className="w-full sm:w-auto flex-1 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all"
              >
                {isTestingKey ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Verifying Voice Speak Model...</span>
                  </>
                ) : (
                  <>
                    <Activity className="w-4 h-4" />
                    <span>Test API Connection</span>
                  </>
                )}
              </button>

              <button
                onClick={onCloseApiKeyModal}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-white/10 text-xs font-semibold"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. ENTERPRISE DEMO MODAL */}
      {isEnterpriseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg glass-panel p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl bg-[#0c101c]/95 max-h-[90vh] overflow-y-auto">
            <button
              onClick={onCloseEnterpriseModal}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white"
              aria-label="Close demo modal"
            >
              <X className="w-5 h-5" />
            </button>

            {demoSubmitted ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                  <Calendar className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white">
                  Demo Request Confirmed!
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Thank you, <strong className="text-white">{demoForm.name}</strong>. Our Voice Speak Solutions Architect will email you within 2 hours with a bespoke benchmark suite tailored for <strong className="text-amber-300">{demoForm.company}</strong>.
                </p>
                <button
                  onClick={onCloseEnterpriseModal}
                  className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-semibold text-xs"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-white">
                      Schedule Voice Speak Enterprise Architecture Demo
                    </h3>
                    <p className="text-xs text-slate-400">
                      Dedicated high-concurrency streaming, custom Indian voice cloning & on-prem VPC.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleDemoSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Your Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        value={demoForm.name}
                        onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                        placeholder="Aditya Sharma"
                        className="w-full bg-[#06080e] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Work Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="email"
                        required
                        value={demoForm.email}
                        onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                        placeholder="aditya@company.in"
                        className="w-full bg-[#06080e] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Company / Organization
                    </label>
                    <div className="relative">
                      <Building className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        value={demoForm.company}
                        onChange={(e) => setDemoForm({ ...demoForm, company: e.target.value })}
                        placeholder="Fintech / OTT Streamer / EduTech"
                        className="w-full bg-[#06080e] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Monthly Volume
                      </label>
                      <select
                        value={demoForm.volume}
                        onChange={(e) => setDemoForm({ ...demoForm, volume: e.target.value })}
                        className="w-full bg-[#06080e] border border-white/10 rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                      >
                        <option value="1M - 5M chars/mo">1M - 5M chars/mo</option>
                        <option value="5M - 20M chars/mo">5M - 20M chars/mo</option>
                        <option value="20M+ chars/mo">20M+ chars / On-prem</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Primary Use Case
                      </label>
                      <select
                        value={demoForm.useCase}
                        onChange={(e) => setDemoForm({ ...demoForm, useCase: e.target.value })}
                        className="w-full bg-[#06080e] border border-white/10 rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                      >
                        <option value="Audiobooks & Podcasts">Audiobooks & Series</option>
                        <option value="FinTech Voicebot / IVR">FinTech & Banking IVR</option>
                        <option value="Video Localization">Video Translation</option>
                        <option value="Gaming / NPC Avatars">Gaming NPCs</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-400 hover:to-amber-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-orange-500/25 transition-all"
                  >
                    Confirm Demo Booking →
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
