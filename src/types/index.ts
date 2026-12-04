export type VoiceGender = 'male' | 'female';

export interface VoicePersona {
  id: string;
  name: string;
  hindiName: string;
  gender: VoiceGender;
  category: string;
  tone: string;
  dialect: string;
  description: string;
  sampleTextHindi: string;
  sampleTextEnglish: string;
  avatarColor: string;
  avatarBg: string;
  badge: string;
}

export interface PresetScript {
  id: string;
  title: string;
  hindiTitle: string;
  category: 'story' | 'news' | 'fintech' | 'hinglish' | 'spiritual' | 'delivery';
  text: string;
  englishTranslation: string;
  recommendedVoiceId: string;
  emotion: string;
}

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  company: string;
  avatar: string;
  quote: string;
  metric: string;
  metricLabel: string;
  verified: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'technical' | 'pricing' | 'language';
}

export interface PricingPlan {
  id: string;
  name: string;
  hindiBadge?: string;
  description: string;
  priceMonthly: number;
  priceAnnual: number;
  characterLimit: string;
  concurrency: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
  ctaVariant: 'primary' | 'secondary' | 'enterprise';
}

export interface BenchmarkData {
  metric: string;
  dhwani: number;
  providerA: number; // Google Cloud
  providerB: number; // AWS Polly
  providerC: number; // Azure
  unit: string;
  isHigherBetter: boolean;
  description: string;
}
