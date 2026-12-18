import React from 'react';
import { Sliders, RotateCcw, Volume2, Cpu, Waves, Radio, Headphones } from 'lucide-react';
import { AudioSettings } from '../types/voice';

interface ManualControlsProps {
  settings: AudioSettings;
  lang: 'hi' | 'en';
  onChangePitch: (val: number) => void;
  onChangeTremolo: (val: number) => void;
  onChangeGain: (val: number) => void;
  onChangeBass: (val: number) => void;
  onChangeTreble: (val: number) => void;
  onChangeDistortion: (val: number) => void;
  onChangeEcho: (delayMs: number, feedback: number) => void;
  onChangeLoopback: (val: boolean) => void;
  onReset: () => void;
}

export const ManualControls: React.FC<ManualControlsProps> = ({
  settings,
  lang,
  onChangePitch,
  onChangeTremolo,
  onChangeGain,
  onChangeBass,
  onChangeTreble,
  onChangeDistortion,
  onChangeEcho,
  onChangeLoopback,
  onReset,
}) => {
  return (
    <section id="tuning-section" className="cyber-card rounded-2xl p-5 sm:p-6 bg-[#12121D]/90">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#FF4D00]" />
          <h3 className="font-orbitron font-bold text-sm text-slate-100">
            {lang === 'hi' ? 'मैन्युअल वॉइस पिच & डीएसपी फाइन-ट्यूनर' : 'MANUAL VOICE PITCH & DSP FINE-TUNER'}
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'रीसेट करें' : 'Reset'}</span>
          </button>
          <span className="text-[10px] font-mono text-slate-400 bg-black/40 px-2 py-0.5 rounded border border-white/10">
            DSP 2.4 Low Latency
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Pitch Slider */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-slate-300 flex items-center gap-1.5">
              <Waves className="w-3.5 h-3.5 text-[#FF4D00]" />
              <span>{lang === 'hi' ? 'वॉइस पिच (आवाज पतली / भारी)' : 'Voice Pitch (Semitones)'}</span>
            </span>
            <span className="font-mono text-[#FF4D00] font-bold">
              {settings.pitchSemitones > 0 ? `+${settings.pitchSemitones.toFixed(1)}` : settings.pitchSemitones.toFixed(1)} st
            </span>
          </div>
          <input
            type="range"
            min="-12"
            max="12"
            step="0.5"
            value={settings.pitchSemitones}
            onChange={(e) => onChangePitch(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#FF4D00]"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>Deep Male (-12)</span>
            <span>Normal (0)</span>
            <span>Girl/Kid (+12)</span>
          </div>
        </div>

        {/* Tremolo / Alien Robot Vibration */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-slate-300 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>{lang === 'hi' ? 'रोबोटिक ट्रेमोलो (कंपन स्पीड)' : 'Robotic Tremolo (AM Mod)'}</span>
            </span>
            <span className="font-mono text-[#00F0FF] font-bold">
              {settings.tremoloHz} Hz
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="50"
            step="1"
            value={settings.tremoloHz}
            onChange={(e) => onChangeTremolo(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00F0FF]"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>Clean (0 Hz)</span>
            <span>Cyber (20 Hz)</span>
            <span>Alien (50 Hz)</span>
          </div>
        </div>

        {/* Mic Gain Boost */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-slate-300 flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>{lang === 'hi' ? 'माइक वॉल्यूम बूस्ट (गैन)' : 'Mic Gain Boost'}</span>
            </span>
            <span className="font-mono text-emerald-400 font-bold">
              {settings.gainPercent}%
            </span>
          </div>
          <input
            type="range"
            min="50"
            max="300"
            step="5"
            value={settings.gainPercent}
            onChange={(e) => onChangeGain(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>Low (50%)</span>
            <span>Normal (100%)</span>
            <span>Boost (300%)</span>
          </div>
        </div>

        {/* Bass Punch / Throat depth */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-slate-300">
              {lang === 'hi' ? 'बास / भारी आवाज बूस्ट' : 'Bass / Chest Resonance'}
            </span>
            <span className="font-mono text-amber-400 font-bold">
              {settings.bassGainDb > 0 ? `+${settings.bassGainDb}` : settings.bassGainDb} dB
            </span>
          </div>
          <input
            type="range"
            min="-10"
            max="12"
            step="1"
            value={settings.bassGainDb}
            onChange={(e) => onChangeBass(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>Slim (-10dB)</span>
            <span>Flat (0dB)</span>
            <span>Heavy (+12dB)</span>
          </div>
        </div>

        {/* Treble / Voice Clarity */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-slate-300">
              {lang === 'hi' ? 'ट्रेबल / स्पष्टता (Clarity)' : 'Treble / Voice Clarity'}
            </span>
            <span className="font-mono text-cyan-300 font-bold">
              {settings.trebleGainDb > 0 ? `+${settings.trebleGainDb}` : settings.trebleGainDb} dB
            </span>
          </div>
          <input
            type="range"
            min="-10"
            max="12"
            step="1"
            value={settings.trebleGainDb}
            onChange={(e) => onChangeTreble(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-300"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>Mellow</span>
            <span>Flat</span>
            <span>Sharp (+12dB)</span>
          </div>
        </div>

        {/* Saturation / Throat Distortion */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-slate-300">
              {lang === 'hi' ? 'मॉन्स्टर डिस्टॉर्शन (क्रंच)' : 'Distortion / Demon Growl'}
            </span>
            <span className="font-mono text-purple-400 font-bold">
              {Math.round(settings.distortion * 100)}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="0.8"
            step="0.05"
            value={settings.distortion}
            onChange={(e) => onChangeDistortion(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>Clean</span>
            <span>Grit</span>
            <span>Demon Growl</span>
          </div>
        </div>

        {/* Echo / Spatial Delay */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-slate-300">
              {lang === 'hi' ? 'इको / डिले इफ़ेक्ट (Echo)' : 'Echo / Slapback Delay'}
            </span>
            <span className="font-mono text-teal-400 font-bold">
              {settings.echoDelayMs} ms
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="250"
            step="10"
            value={settings.echoDelayMs}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              onChangeEcho(val, val > 0 ? 0.3 : 0);
            }}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>Off (0ms)</span>
            <span>Slap (80ms)</span>
            <span>Cave (250ms)</span>
          </div>
        </div>

        {/* Direct Loopback Self-Monitoring Toggle */}
        <div className="sm:col-span-2 lg:col-span-2 flex items-center justify-between p-3.5 bg-black/50 rounded-xl border border-white/5">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange-500/20 border border-orange-500/30 flex items-center justify-center shrink-0 text-[#FF4D00]">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-200">
                {lang === 'hi' ? 'Self-Hear / Monitor (खुद की बदली हुई आवाज़ सुनें)' : 'Self-Hear / Earphone Audio Monitor'}
              </div>
              <div className="text-[10px] text-slate-400 leading-snug mt-0.5">
                {lang === 'hi'
                  ? '⚠️ चेतावनी: अगर स्पीकर पर सुनेंगे तो इको (हॉलिंग) आ सकती है। ईयरफोन लगाकर टेस्ट करें।'
                  : 'Plug in earphones while testing self-hear to prevent acoustic loopback echo.'}
              </div>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer shrink-0 ml-4">
            <input
              type="checkbox"
              checked={settings.loopback}
              onChange={(e) => onChangeLoopback(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF4D00]"></div>
          </label>
        </div>
      </div>
    </section>
  );
};
