import React from 'react';
import { Volume2, Gamepad2, Globe } from 'lucide-react';

interface HeaderProps {
  lang: 'hi' | 'en';
  onToggleLang: () => void;
  onOpenGuide: () => void;
  activeSection: string;
  onNavigate: (section: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  onOpenGuide,
  activeSection,
  onNavigate,
}) => {
  return (
    <header className="w-full bg-[#0A0A0E]/90 backdrop-blur-md border-b border-amber-500/20 py-3 px-4 sm:px-8 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        {/* Zone 1: Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#FF4D00] to-[#FFB800] flex items-center justify-center font-orbitron font-extrabold text-black text-sm shadow-md shadow-orange-500/20">
            FF
          </div>
          <div>
            <span className="font-orbitron font-black text-base sm:text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#FF4D00] via-[#FFB800] to-slate-100 whitespace-nowrap block">
              FREE FIRE VOICE
            </span>
            <span className="text-[10px] text-slate-400 font-sans tracking-wider uppercase block">
              {lang === 'hi' ? 'डायरेक्ट ऑडियो इंजन' : 'Real-Time DSP Engine'}
            </span>
          </div>
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold tracking-wide text-slate-300">
          <button
            onClick={() => onNavigate('presets')}
            className={`transition-colors whitespace-nowrap py-1 ${
              activeSection === 'presets' ? 'text-[#FFB800] border-b border-[#FFB800]' : 'hover:text-slate-100'
            }`}
          >
            {lang === 'hi' ? 'वॉइस मोड्स' : 'Presets'}
          </button>
          <button
            onClick={() => onNavigate('tuning')}
            className={`transition-colors whitespace-nowrap py-1 ${
              activeSection === 'tuning' ? 'text-[#FFB800] border-b border-[#FFB800]' : 'hover:text-slate-100'
            }`}
          >
            {lang === 'hi' ? 'फाइन ट्यूनर' : 'Pitch DSP'}
          </button>
          <button
            onClick={() => onNavigate('soundboard')}
            className={`transition-colors whitespace-nowrap py-1 ${
              activeSection === 'soundboard' ? 'text-[#FFB800] border-b border-[#FFB800]' : 'hover:text-slate-100'
            }`}
          >
            {lang === 'hi' ? 'साउंडबोर्ड (Booyah)' : 'Soundboard'}
          </button>
          <button
            onClick={() => onNavigate('recorder')}
            className={`transition-colors whitespace-nowrap py-1 ${
              activeSection === 'recorder' ? 'text-[#FFB800] border-b border-[#FFB800]' : 'hover:text-slate-100'
            }`}
          >
            {lang === 'hi' ? 'रिकॉर्ड & टेस्ट' : 'Recorder'}
          </button>
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Language Toggle */}
          <button
            onClick={onToggleLang}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 text-xs font-medium transition"
            title="Toggle Language / भाषा बदलें"
          >
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-semibold">{lang === 'hi' ? 'EN' : 'हिन्दी'}</span>
          </button>

          {/* Guide Primary CTA */}
          <button
            onClick={onOpenGuide}
            className="bg-gradient-to-r from-[#FF4D00] to-[#FF8C00] hover:from-[#E04400] hover:to-[#FF7700] text-black font-orbitron font-bold text-xs px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 shadow-lg shadow-orange-500/20 active:scale-95 transition"
          >
            <Gamepad2 className="w-4 h-4 text-black" />
            <span className="whitespace-nowrap">
              {lang === 'hi' ? 'गेम में कैसे इस्तेमाल करें?' : 'Game Bypass Guide'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
