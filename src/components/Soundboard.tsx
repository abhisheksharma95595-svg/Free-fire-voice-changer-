import React, { useState } from 'react';
import { Volume2, Trophy, Crosshair, ShieldAlert, Zap, Skull, HeartPulse, Smile, Compass } from 'lucide-react';
import { voiceEngine } from '../audio/VoiceEngine';

interface SoundboardProps {
  lang: 'hi' | 'en';
}

interface SoundItem {
  id: string;
  label: string;
  labelHi: string;
  sub: string;
  subHi: string;
  icon: React.ReactNode;
  color: string;
}

export const Soundboard: React.FC<SoundboardProps> = ({ lang }) => {
  const [playingId, setPlayingId] = useState<string | null>(null);

  const sounds: SoundItem[] = [
    {
      id: 'booyah',
      label: 'BOOYAH!',
      labelHi: 'बूयाह (BOOYAH!)',
      sub: 'Victory Fanfare',
      subHi: 'जीत का बिगुल',
      icon: <Trophy className="w-5 h-5 text-amber-400" />,
      color: '#FFB800',
    },
    {
      id: 'headshot',
      label: 'HEADSHOT',
      labelHi: 'हेडशॉट',
      sub: 'Sniper Crack + Ding',
      subHi: 'हेलमेट क्रैक साउंड',
      icon: <Crosshair className="w-5 h-5 text-red-500" />,
      color: '#EF4444',
    },
    {
      id: 'enemy',
      label: 'ENEMY AHEAD',
      labelHi: 'दुश्मन सामने है',
      sub: 'Tactical Ping',
      subHi: 'डेंजर मार्कर पिंग',
      icon: <Compass className="w-5 h-5 text-orange-400" />,
      color: '#FB923C',
    },
    {
      id: 'rush',
      label: 'RUSH NOW!',
      labelHi: 'रश करो!',
      sub: 'War Horn Alert',
      subHi: 'सारे मिलकर रश',
      icon: <Zap className="w-5 h-5 text-yellow-400" />,
      color: '#FACC15',
    },
    {
      id: 'cover',
      label: 'COVER ME',
      labelHi: 'कवर दो मुझे',
      sub: 'Squad Comms',
      subHi: 'स्क्वाड सपोर्ट कॉल',
      icon: <ShieldAlert className="w-5 h-5 text-cyan-400" />,
      color: '#22D3EE',
    },
    {
      id: 'quadra',
      label: 'QUADRA KILL',
      labelHi: 'क्वाड्रा किल (4 किल)',
      sub: 'Sub-bass Laser Wipe',
      subHi: 'पूरी स्क्वाड वाइप',
      icon: <Skull className="w-5 h-5 text-purple-400" />,
      color: '#C084FC',
    },
    {
      id: 'medkit',
      label: 'MEDKIT NEEDED',
      labelHi: 'मेडकिट चाहिए',
      sub: 'Health Alert',
      subHi: 'कम एचपी चेतावनी',
      icon: <HeartPulse className="w-5 h-5 text-emerald-400" />,
      color: '#34D399',
    },
    {
      id: 'laugh',
      label: 'EMOTE LAUGH',
      labelHi: 'इमोट हंसी',
      sub: 'Funny Gamer Chime',
      subHi: 'मजेदार ट्रोल हंसी',
      icon: <Smile className="w-5 h-5 text-pink-400" />,
      color: '#F472B6',
    },
  ];

  const handleTrigger = (id: string) => {
    setPlayingId(id);
    voiceEngine.playSoundEffect(id);
    setTimeout(() => {
      setPlayingId((curr) => (curr === id ? null : curr));
    }, 900);
  };

  return (
    <section id="soundboard-section" className="cyber-card rounded-2xl p-5 sm:p-6 bg-[#12121D]/90">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-[#FFB800]" />
          <h3 className="font-orbitron font-bold text-sm text-slate-100">
            {lang === 'hi' ? 'फ्री फायर साउंडबोर्ड (गेम इफेक्ट्स)' : 'FREE FIRE TACTICAL SOUNDBOARD'}
          </h3>
        </div>
        <span className="text-[11px] font-mono text-slate-400 bg-black/40 px-2 py-0.5 rounded border border-white/10">
          Live Game Cues
        </span>
      </div>

      <p className="text-xs text-slate-400 mb-4">
        {lang === 'hi'
          ? 'गेम में स्क्वाड को बिना टाइप किए तुरंत आवाज़ और सिग्नल भेजने के लिए किसी भी बटन पर टैप करें:'
          : 'Tap any tactical cue button to instantly broadcast dynamic game sounds into your active mic stream:'}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {sounds.map((sound) => {
          const isPlaying = playingId === sound.id;

          return (
            <button
              key={sound.id}
              onClick={() => handleTrigger(sound.id)}
              className={`p-3.5 rounded-xl border flex flex-col items-center text-center gap-2 transition duration-200 group active:scale-95 focus:outline-none ${
                isPlaying
                  ? 'border-amber-400 bg-amber-500/20 scale-[0.98]'
                  : 'border-white/10 bg-black/40 hover:border-amber-500/40 hover:bg-[#1a1a2e]'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 ${
                  isPlaying ? 'animate-ping' : ''
                }`}
                style={{
                  background: `${sound.color}22`,
                  border: `1px solid ${sound.color}44`,
                }}
              >
                {sound.icon}
              </div>

              <div>
                <span className="font-orbitron font-bold text-xs text-slate-100 block group-hover:text-amber-300">
                  {lang === 'hi' ? sound.labelHi : sound.label}
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  {lang === 'hi' ? sound.subHi : sound.sub}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
