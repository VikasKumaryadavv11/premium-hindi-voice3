import React, { useState, useEffect } from 'react';
import { Volume2, Sparkles, Menu, X, ArrowRight, Key, Globe2 } from 'lucide-react';

interface NavbarProps {
  onOpenApiKeyModal: () => void;
  lang: 'en' | 'hi';
  onToggleLang: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenApiKeyModal,
  lang,
  onToggleLang,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: lang === 'en' ? 'Reference Video Matcher' : 'संदर्भ वीडियो मैचिंग', href: '#reference-matcher' },
    { name: lang === 'en' ? 'Indian Voice Studio' : 'भारतीय वॉइस स्टूडियो', href: '#studio' },
    { name: lang === 'en' ? 'Features' : 'विशेषताएं', href: '#features' },
    { name: lang === 'en' ? 'Benchmarks' : 'सटीकता सूचकांक', href: '#benchmarks' },
    { name: lang === 'en' ? 'Pricing' : 'मूल्य निर्धारण', href: '#pricing' },
    { name: lang === 'en' ? 'FAQ' : 'अक्सर पूछे जाने वाले सवाल', href: '#faq' },
  ];

  return (
    <>
      {/* Top Banner Ribbon */}
      <div className="w-full bg-gradient-to-r from-orange-600/90 via-amber-600/90 to-rose-600/90 text-white text-xs py-1.5 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2 select-none shadow-sm relative z-50">
        <span className="inline-flex items-center gap-1 bg-black/20 rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-wider">
          <Sparkles className="w-3 h-3 text-amber-200 animate-spin" style={{ animationDuration: '4s' }} />
          AI MODEL: VOICE SPEAK ACTIVE
        </span>
        <span className="hidden sm:inline">
          {lang === 'en'
            ? 'Realistic Indian Male & Female Voice AI. Reference Video Style Matching & MP3 Export.'
            : 'सजीव भारतीय पुरुष एवं स्त्री वाणी। संदर्भ वीडियो वॉइस मैचिंग एवं MP3 डाउनलोड।'}
        </span>
        <a
          href="#studio"
          className="underline hover:text-amber-100 font-semibold inline-flex items-center gap-0.5 transition-colors"
        >
          {lang === 'en' ? 'Open Studio' : 'स्टूडियो खोलें'} <ArrowRight className="w-3 h-3" />
        </a>
      </div>

      {/* Sticky Main Nav */}
      <nav
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#07090e]/85 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3'
            : 'bg-[#07090e]/40 backdrop-blur-md border-b border-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 via-amber-500 to-rose-600 p-[1px] shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-shadow">
                <div className="w-full h-full bg-[#0b0e17] rounded-[11px] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/10 to-transparent pointer-events-none" />
                  <Volume2 className="w-5 h-5 text-orange-400 group-hover:scale-110 transition-transform" />
                  <span className="absolute -bottom-1 text-[9px] font-hindi font-bold text-orange-300/40 select-none">
                    ध्वनि
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-white">
                    Voice Speak<span className="text-orange-500">.ai</span>
                  </span>
                  <span className="font-hindi text-xs px-1.5 py-0.5 rounded bg-orange-500/10 border border-orange-500/20 text-orange-400 font-medium">
                    ध्वनि AI
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-medium tracking-wider -mt-1 hidden sm:block">
                  REALISTIC INDIAN VOICE AI MODEL
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Action Buttons & Language Toggle */}
            <div className="hidden sm:flex items-center gap-2.5">
              {/* Language Switcher */}
              <button
                onClick={onToggleLang}
                title="Toggle Language"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-xs font-medium text-slate-300 hover:text-white border border-white/10 transition-colors"
              >
                <Globe2 className="w-3.5 h-3.5 text-orange-400" />
                <span>{lang === 'en' ? 'EN / हिंदी' : 'हिंदी / EN'}</span>
              </button>

              <a
                href="#studio"
                className="px-3.5 py-2 text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/5 rounded-lg border border-white/10 transition-all"
              >
                {lang === 'en' ? 'Test Voices' : 'स्वर सुनें'}
              </a>

              <button
                onClick={onOpenApiKeyModal}
                className="relative group overflow-hidden rounded-lg p-[1px] font-semibold text-sm shadow-md shadow-orange-500/20 hover:shadow-orange-500/40 transition-shadow"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 rounded-lg group-hover:opacity-90 transition-opacity" />
                <div className="relative px-4 py-2 bg-gradient-to-r from-orange-600 to-amber-600 rounded-[7px] text-white flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Get API Key' : 'निःशुल्क API Key'}</span>
                </div>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={onToggleLang}
                className="px-2 py-1 text-xs rounded bg-slate-800 text-slate-300 border border-white/10"
              >
                {lang === 'en' ? 'हिं' : 'EN'}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-slate-900 border border-white/10 text-slate-300 hover:text-white"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 px-4 pt-3 pb-5 border-t border-white/10 bg-[#0a0e1a]/95 backdrop-blur-2xl">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-base font-medium text-slate-200 hover:bg-white/5 rounded-lg transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
                <a
                  href="#studio"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 text-sm font-semibold bg-white/5 hover:bg-white/10 text-white rounded-lg border border-white/10"
                >
                  {lang === 'en' ? 'Interactive Voice Studio' : 'इंटरएक्टिव ध्वनि स्टूडियो'}
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenApiKeyModal();
                  }}
                  className="w-full py-2.5 text-sm font-semibold bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-lg shadow-lg flex items-center justify-center gap-2"
                >
                  <Key className="w-4 h-4" />
                  {lang === 'en' ? 'Get API Key (10k Chars Free)' : 'निःशुल्क API Key प्राप्त करें'}
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};
