import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ReferenceVoiceMatcher } from './components/ReferenceVoiceMatcher';
import { SpeechGeneratorStudio } from './components/SpeechGeneratorStudio';
import { SocialProof } from './components/SocialProof';
import { Features } from './components/Features';
import { VoiceGallery } from './components/VoiceGallery';
import { Benchmarks } from './components/Benchmarks';
import { UseCases } from './components/UseCases';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { Modals } from './components/Modals';
import { DEFAULT_REFERENCE_PROFILE } from './data/referenceProfiles';
import { ReferenceVoiceAnalysis } from './types/voiceStudio';

export function App() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [isEnterpriseModalOpen, setIsEnterpriseModalOpen] = useState(false);

  // Active Reference Voice Profile (holds uploaded video/audio acoustic extraction)
  const [referenceProfile, setReferenceProfile] = useState<ReferenceVoiceAnalysis>(DEFAULT_REFERENCE_PROFILE);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  const handleApplyReferenceProfile = (profile: ReferenceVoiceAnalysis) => {
    setReferenceProfile(profile);
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col selection:bg-orange-500 selection:text-white">
      {/* Sticky Navigation */}
      <Navbar
        onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        lang={lang}
        onToggleLang={toggleLanguage}
      />

      {/* Main Landing Page Content */}
      <main className="flex-1">
        {/* 1. Hero Section with Interactive Indian Male Voice Quick-Player */}
        <Hero
          onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
          lang={lang}
        />

        {/* 2. Upload Reference Video & Acoustic Voice Matching Studio */}
        <section id="reference-matcher" className="py-12 relative scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ReferenceVoiceMatcher
              currentProfile={referenceProfile}
              onApplyProfile={handleApplyReferenceProfile}
              lang={lang}
            />
          </div>
        </section>

        {/* 3. Text-To-Speech Speech Generator Studio with MP3 Download */}
        <SpeechGeneratorStudio
          referenceProfile={referenceProfile}
          lang={lang}
          onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        />

        {/* 4. Social Proof & Interactive A/B Comparison */}
        <SocialProof lang={lang} />

        {/* 5. Core Features & Indic Neural Innovations */}
        <Features
          lang={lang}
          onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        />

        {/* 6. Voice Gallery & Navarasa Emotional Roster */}
        <VoiceGallery
          lang={lang}
          onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        />

        {/* 7. Performance Benchmarks vs Global Cloud TTS */}
        <Benchmarks lang={lang} />

        {/* 8. Industry Specific High-Impact Use Cases */}
        <UseCases
          lang={lang}
          onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        />

        {/* 9. Pricing Plans & Interactive Cost Calculator */}
        <Pricing
          lang={lang}
          onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        />

        {/* 10. Verified Customer Testimonials */}
        <Testimonials lang={lang} />

        {/* 11. Frequently Asked Questions Accordion */}
        <FAQ lang={lang} />

        {/* 12. Conversion-Focused Closing CTA with Live Key Generator */}
        <CTASection
          lang={lang}
          onOpenEnterpriseModal={() => setIsEnterpriseModalOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Interactive Signup & Demo Modals */}
      <Modals
        isApiKeyModalOpen={isApiKeyModalOpen}
        onCloseApiKeyModal={() => setIsApiKeyModalOpen(false)}
        isEnterpriseModalOpen={isEnterpriseModalOpen}
        onCloseEnterpriseModal={() => setIsEnterpriseModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}

export default App;
