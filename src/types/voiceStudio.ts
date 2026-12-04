export interface ReferenceVoiceAnalysis {
  id: string;
  sourceType: 'video' | 'audio' | 'preset';
  fileName: string;
  speakerName: string;
  gender: 'male' | 'female';
  fundamentalFrequencyHz: number; // e.g. 108 Hz for deep male
  depthScore: number; // 0 - 100% (formant chest resonance)
  warmthScore: number; // 0 - 100%
  speakingRateWpm: number; // Words per minute, e.g. 138
  pauseDurationMs: number; // Average pause at punctuation, e.g. 520ms
  breathIntervalSeconds: number; // Natural breath interval, e.g. 4.8s
  accentType: 'Indian Standard Khariboli' | 'Indian Urban English' | 'Bambaiya Hinglish' | 'Classic Sanskritized';
  detectedEmotion: 'Deep Narrative' | 'Authoritative / News' | 'Warm Storyteller' | 'Inspiring / Energetic' | 'Conversational';
  acousticFidelity: number; // e.g. 98.6%
  sampleDurationSec: number;
  videoPreviewUrl?: string;
  audioPreviewUrl?: string;
  isOwnerPermissionVerified: boolean;
  permissionDetails?: {
    ownerName: string;
    consentDate: string;
    scope: string;
    verifiedBadgeId: string;
  };
}

export interface VoiceOption {
  id: string;
  name: string;
  hindiName: string;
  gender: 'male' | 'female';
  role: string;
  description: string;
  badge: string;
  defaultPitch: number;
  defaultSpeed: number;
  defaultDepth: number;
  accent: string;
  avatarColor: string;
  sampleHindi: string;
  sampleEnglish: string;
  isReferenceMatched?: boolean;
}

export type EmotionType = 
  | 'Deep Narrative'
  | 'Authoritative / News'
  | 'Warm Storyteller'
  | 'Inspiring / Energetic'
  | 'Calm / Conversational'
  | 'Conversational'
  | 'Serious & Formal';
