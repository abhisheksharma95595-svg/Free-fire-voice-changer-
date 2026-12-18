import React from 'react';
import { Sliders, Sparkles } from 'lucide-react';
import { PresetId } from '../types/voice';
import { PRESETS } from '../audio/VoiceEngine';

interface PresetGridProps {
  currentPreset: PresetId;
  lang: 'hi' | 'en';
  onSelectPreset: (id: PresetId) => void;
  onOpenCustomTuning: () => void;
}

export const PresetGrid: React.FC<PresetGridProps> = ({
  currentPreset,
  lang,
  onSelectPreset,
  onOpenCustomTuning,
}) => {
  const presetKeys: PresetId[] = ['raistar', 'girl', 'kid', 'deep', 'robot', 'alien', 'normal'];

  return (
    <section id="presets-section" className="space-y-3">
      <div className="flex justify-between items-center">
        <h3 className="font-orbitron font-bold text-sm tracking-wider text-slate-200 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#FFB800]" />
          <span>{lang === 'hi' ? 'वॉइस मोड्स (PRESET MODES)' : 'PRESET VOICE MODES'}</span>
        </h3>
        <span className="text-[11px] font-mono text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
          Direct Realtime DSP
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
        {presetKeys.map((key) => {
          const item = PRESETS[key];
          const isActive = currentPreset === key;

          return (
            <button
              key={key}
              onClick={() => onSelectPreset(key)}
              className={`cyber-card p-4 rounded-xl flex flex-col items-center text-center gap-2.5 transition-all duration-200 group relative overflow-hidden text-left focus:outline-none ${
                isActive
                  ? 'border-[#FF4D00] shadow-lg shadow-orange-500/20 bg-[#1A1828]'
                  : 'hover:border-amber-500/50 hover:bg-[#161624]'
              }`}
            >
              {/* Active Badge */}
              {isActive && (
                <span className="absolute top-2 right-2 text-[9px] font-black font-orbitron tracking-wider text-[#FF4D00] bg-orange-500/20 px-1.5 py-0.5 rounded border border-orange-500/30">
                  ACTIVE
                </span>
              )}

              {/* Icon avatar */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-md transition-transform group-hover:scale-110"
                style={{
                  background: `linear-gradient(135deg, ${item.accentColor}33, ${item.accentColor}11)`,
                  border: `1px solid ${item.accentColor}66`,
                }}
              >
                {item.icon}
              </div>

              {/* Title & Description */}
              <div className="w-full">
                <h4
                  className={`font-orbitron font-bold text-xs sm:text-sm tracking-wide transition-colors truncate ${
                    isActive ? 'text-[#FFB800]' : 'text-slate-100 group-hover:text-amber-300'
                  }`}
                >
                  {lang === 'hi' ? item.nameHi : item.name}
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1 leading-tight">
                  {lang === 'hi' ? item.taglineHi : item.tagline}
                </p>
              </div>

              {/* Pitch semitone indicator */}
              <span className="text-[10px] font-mono text-slate-400 bg-black/40 px-2 py-0.5 rounded-full">
                {item.pitchSemitones > 0 ? `+${item.pitchSemitones}` : item.pitchSemitones} st
              </span>
            </button>
          );
        })}

        {/* Custom Fine-Tuning Card Button */}
        <button
          onClick={onOpenCustomTuning}
          className={`cyber-card p-4 rounded-xl flex flex-col items-center text-center justify-center gap-2.5 border-dashed border-amber-500/40 hover:bg-amber-500/10 transition-all duration-200 group focus:outline-none ${
            currentPreset === 'custom' ? 'border-[#FFB800] bg-amber-500/15' : ''
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 group-hover:rotate-45 transition duration-300">
            <Sliders className="w-6 h-6 text-[#FFB800]" />
          </div>
          <div>
            <h4 className="font-orbitron font-bold text-xs sm:text-sm text-[#FFB800]">
              {lang === 'hi' ? 'कस्टम ट्यूनर' : 'CUSTOM TUNER'}
            </h4>
            <p className="text-[10px] text-slate-400 mt-0.5">
              {lang === 'hi' ? 'मैन्युअल पिच & इफेक्ट्स' : 'Manual Sliders'}
            </p>
          </div>
        </button>
      </div>
    </section>
  );
};
