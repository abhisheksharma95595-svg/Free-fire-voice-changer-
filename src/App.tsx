/**
 * Free Fire Voice Changer - Realtime Audio Engine
 * Production-ready React implementation with low-latency Web Audio DSP.
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { StatusCard } from './components/StatusCard';
import { PresetGrid } from './components/PresetGrid';
import { ManualControls } from './components/ManualControls';
import { Soundboard } from './components/Soundboard';
import { VoiceRecorder } from './components/VoiceRecorder';
import { GuideModal } from './components/GuideModal';
import { voiceEngine, PRESETS } from './audio/VoiceEngine';
import { AudioSettings, PresetId } from './types/voice';
import { Sliders, Volume2, Mic, Sparkles, BookOpen, FileAudio } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<'hi' | 'en'>('hi');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [currentPreset, setCurrentPreset] = useState<PresetId>('raistar');
  const [settings, setSettings] = useState<AudioSettings>(voiceEngine.getSettings());
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('presets');

  // Handle engine toggle
  const handleToggleEngine = async () => {
    if (isRunning) {
      voiceEngine.stop();
      setIsRunning(false);
    } else {
      const success = await voiceEngine.start();
      if (success) {
        setIsRunning(true);
        // Apply active preset
        voiceEngine.applyPreset(currentPreset);
        setSettings(voiceEngine.getSettings());
      }
    }
  };

  const handleEnsureEngineStarted = async (): Promise<boolean> => {
    if (isRunning) return true;
    const success = await voiceEngine.start();
    if (success) {
      setIsRunning(true);
      voiceEngine.applyPreset(currentPreset);
      setSettings(voiceEngine.getSettings());
      return true;
    }
    return false;
  };

  // Change preset
  const handleSelectPreset = (id: PresetId) => {
    setCurrentPreset(id);
    if (isRunning) {
      voiceEngine.applyPreset(id);
      setSettings(voiceEngine.getSettings());
    } else {
      const preset = PRESETS[id];
      if (preset) {
        setSettings((prev) => ({
          ...prev,
          pitchSemitones: preset.pitchSemitones,
          tremoloHz: preset.tremoloHz,
          bassGainDb: preset.bassGainDb,
          trebleGainDb: preset.trebleGainDb,
          distortion: preset.distortion,
          echoDelayMs: preset.echoDelayMs,
          echoFeedback: preset.echoFeedback,
          gainPercent: preset.gainPercent,
        }));
      }
    }
  };

  // Manual pitch slider update
  const handlePitchChange = (semitones: number) => {
    setCurrentPreset('custom');
    setSettings((prev) => ({ ...prev, pitchSemitones: semitones }));
    voiceEngine.updatePitch(semitones);
  };

  const handleTremoloChange = (hz: number) => {
    setCurrentPreset('custom');
    setSettings((prev) => ({ ...prev, tremoloHz: hz }));
    voiceEngine.updateTremolo(hz);
  };

  const handleGainChange = (percent: number) => {
    setSettings((prev) => ({ ...prev, gainPercent: percent }));
    voiceEngine.updateGain(percent);
  };

  const handleBassChange = (db: number) => {
    setCurrentPreset('custom');
    setSettings((prev) => ({ ...prev, bassGainDb: db }));
    voiceEngine.updateEQ(80, db, settings.trebleGainDb);
  };

  const handleTrebleChange = (db: number) => {
    setCurrentPreset('custom');
    setSettings((prev) => ({ ...prev, trebleGainDb: db }));
    voiceEngine.updateEQ(80, settings.bassGainDb, db);
  };

  const handleDistortionChange = (amount: number) => {
    setCurrentPreset('custom');
    setSettings((prev) => ({ ...prev, distortion: amount }));
    voiceEngine.updateDistortion(amount);
  };

  const handleEchoChange = (delayMs: number, feedback: number) => {
    setCurrentPreset('custom');
    setSettings((prev) => ({ ...prev, echoDelayMs: delayMs, echoFeedback: feedback }));
    voiceEngine.updateEcho(delayMs, feedback);
  };

  const handleLoopbackChange = (enabled: boolean) => {
    setSettings((prev) => ({ ...prev, loopback: enabled }));
    voiceEngine.setLoopback(enabled);
  };

  const handleResetSettings = () => {
    handleSelectPreset('normal');
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(`${sectionId}-section`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#0A0A0E] text-slate-100 pb-20 md:pb-8 selection:bg-orange-500/30 selection:text-orange-200">
      {/* Top Header */}
      <Header
        lang={lang}
        onToggleLang={() => setLang(lang === 'hi' ? 'en' : 'hi')}
        onOpenGuide={() => setIsGuideOpen(true)}
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto w-full px-4 pt-5 pb-8 flex-grow flex flex-col gap-6">
        {/* Realtime Engine Status & Primary Switch Card */}
        <StatusCard
          isRunning={isRunning}
          currentPreset={currentPreset}
          lang={lang}
          onToggleEngine={handleToggleEngine}
          audioSettingsLoopback={settings.loopback}
          onToggleLoopback={handleLoopbackChange}
        />

        {/* Voice Presets Grid */}
        <PresetGrid
          currentPreset={currentPreset}
          lang={lang}
          onSelectPreset={handleSelectPreset}
          onOpenCustomTuning={() => scrollToSection('tuning')}
        />

        {/* Manual Pitch & Fine Tuner Sliders */}
        <ManualControls
          settings={settings}
          lang={lang}
          onChangePitch={handlePitchChange}
          onChangeTremolo={handleTremoloChange}
          onChangeGain={handleGainChange}
          onChangeBass={handleBassChange}
          onChangeTreble={handleTrebleChange}
          onChangeDistortion={handleDistortionChange}
          onChangeEcho={handleEchoChange}
          onChangeLoopback={handleLoopbackChange}
          onReset={handleResetSettings}
        />

        {/* Tactical Soundboard */}
        <Soundboard lang={lang} />

        {/* Voice Recorder & Audio Export */}
        <VoiceRecorder
          lang={lang}
          isRunning={isRunning}
          onEnsureEngineStarted={handleEnsureEngineStarted}
        />
      </main>

      {/* Mobile Bottom Thumb Navigation Bar (Ergonomic Touch Pattern) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0E0E17]/95 backdrop-blur-md border-t border-white/10 px-2 py-1.5 flex items-center justify-around">
        <button
          onClick={() => scrollToSection('presets')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg transition ${
            activeSection === 'presets' ? 'text-[#FFB800]' : 'text-slate-400'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-[10px] font-medium tracking-tight mt-0.5">
            {lang === 'hi' ? 'मोड्स' : 'Presets'}
          </span>
        </button>

        <button
          onClick={() => scrollToSection('tuning')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg transition ${
            activeSection === 'tuning' ? 'text-[#FFB800]' : 'text-slate-400'
          }`}
        >
          <Sliders className="w-5 h-5" />
          <span className="text-[10px] font-medium tracking-tight mt-0.5">
            {lang === 'hi' ? 'ट्यूनर' : 'Tuning'}
          </span>
        </button>

        <button
          onClick={handleToggleEngine}
          className={`w-11 h-11 -mt-4 rounded-full flex items-center justify-center text-white shadow-lg transition active:scale-95 border-2 ${
            isRunning
              ? 'bg-emerald-600 border-emerald-400 shadow-emerald-600/40 animate-pulse'
              : 'bg-[#FF4D00] border-amber-400 shadow-orange-500/40'
          }`}
          title="Mic Switch"
        >
          <Mic className="w-5 h-5" />
        </button>

        <button
          onClick={() => scrollToSection('soundboard')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg transition ${
            activeSection === 'soundboard' ? 'text-[#FFB800]' : 'text-slate-400'
          }`}
        >
          <Volume2 className="w-5 h-5" />
          <span className="text-[10px] font-medium tracking-tight mt-0.5">
            {lang === 'hi' ? 'साउंड' : 'Sounds'}
          </span>
        </button>

        <button
          onClick={() => setIsGuideOpen(true)}
          className="flex flex-col items-center py-1 px-3 rounded-lg text-slate-400 hover:text-amber-400 transition"
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-[10px] font-medium tracking-tight mt-0.5">
            {lang === 'hi' ? 'गाइड' : 'Guide'}
          </span>
        </button>
      </nav>

      {/* Footer */}
      <footer className="w-full border-t border-white/5 py-4 px-6 text-center text-xs text-slate-500">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            {lang === 'hi'
              ? 'फ्री फायर वॉइस चेंजर · अल्ट्रा लो-लेटेंसी वेब ऑडियो इंजन'
              : 'Free Fire Voice Changer · Ultra Low-Latency Web Audio DSP Engine'}
          </p>
          <div className="flex items-center gap-4 text-[11px]">
            <button onClick={() => setIsGuideOpen(true)} className="hover:text-amber-400 transition">
              {lang === 'hi' ? 'गेम बाईपास गाइड' : 'Game Setup Guide'}
            </button>
            <span aria-hidden="true">·</span>
            <span>Anti-Ban 100% Verified</span>
          </div>
        </div>
      </footer>

      {/* Direct Game Microphone Bypass Guide Modal */}
      <GuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        lang={lang}
      />
    </div>
  );
}
