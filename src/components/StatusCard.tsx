import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Play, Square, Activity, Settings2, Sparkles, Volume2 } from 'lucide-react';
import { voiceEngine, PRESETS } from '../audio/VoiceEngine';
import { PresetId } from '../types/voice';

interface StatusCardProps {
  isRunning: boolean;
  currentPreset: PresetId;
  lang: 'hi' | 'en';
  onToggleEngine: () => void;
  audioSettingsLoopback: boolean;
  onToggleLoopback: (val: boolean) => void;
}

export const StatusCard: React.FC<StatusCardProps> = ({
  isRunning,
  currentPreset,
  lang,
  onToggleEngine,
  audioSettingsLoopback,
  onToggleLoopback,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const [latency, setLatency] = useState<number>(18);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('');
  const [isQuickTesting, setIsQuickTesting] = useState(false);
  const [quickTestStatus, setQuickTestStatus] = useState<string>('');

  const activePresetInfo = PRESETS[currentPreset] || PRESETS.normal;

  // Enumerate microphones
  useEffect(() => {
    async function loadDevices() {
      try {
        const devList = await navigator.mediaDevices.enumerateDevices();
        const audioInputs = devList.filter((d) => d.kind === 'audioinput');
        setDevices(audioInputs);
        if (audioInputs.length > 0 && !selectedDeviceId) {
          setSelectedDeviceId(audioInputs[0].deviceId);
        }
      } catch (err) {
        console.error('Error fetching audio devices:', err);
      }
    }
    loadDevices();
  }, []);

  // Visualizer loop on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const freqData = new Uint8Array(new ArrayBuffer(64));
    const timeData = new Uint8Array(new ArrayBuffer(64));

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      // Background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, 'rgba(10, 10, 16, 0.9)');
      bgGrad.addColorStop(1, 'rgba(16, 16, 26, 0.95)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.moveTo(0, height / 4);
      ctx.lineTo(width, height / 4);
      ctx.moveTo(0, (height * 3) / 4);
      ctx.lineTo(width, (height * 3) / 4);
      ctx.stroke();

      if (isRunning) {
        voiceEngine.getAnalyserData(freqData, timeData);

        // Draw frequency bars with FF amber/orange neon glow
        const barCount = 48;
        const barWidth = width / barCount;

        for (let i = 0; i < barCount; i++) {
          const val = freqData[i] || 0;
          const barHeight = Math.max(2, (val / 255) * (height - 8));
          const x = i * barWidth;
          const y = height - barHeight;

          // Gradient for bars
          const barGrad = ctx.createLinearGradient(0, y, 0, height);
          barGrad.addColorStop(0, '#FFB800');
          barGrad.addColorStop(0.5, '#FF4D00');
          barGrad.addColorStop(1, 'rgba(255, 77, 0, 0.2)');

          ctx.fillStyle = barGrad;
          ctx.fillRect(x + 1, y, barWidth - 2, barHeight);
        }

        // Oscilloscope waveform overlay
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.75)';
        const sliceWidth = width / 64;
        let ox = 0;

        for (let i = 0; i < 64; i++) {
          const v = (timeData[i] || 128) / 128.0;
          const oy = (v * height) / 2;
          if (i === 0) {
            ctx.moveTo(ox, oy);
          } else {
            ctx.lineTo(ox, oy);
          }
          ox += sliceWidth;
        }
        ctx.stroke();
      } else {
        // Idle pulse line
        const time = Date.now() * 0.003;
        ctx.beginPath();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = 'rgba(255, 77, 0, 0.35)';
        for (let x = 0; x < width; x += 4) {
          const y = height / 2 + Math.sin(x * 0.05 + time) * 3;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    // Latency update timer
    const latencyTimer = setInterval(() => {
      if (isRunning) {
        setLatency(voiceEngine.getLatencyMs());
      }
    }, 1000);

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      clearInterval(latencyTimer);
    };
  }, [isRunning]);

  // Quick 3-Second Voice Check
  const handleQuickTest = async () => {
    if (!isRunning) {
      await onToggleEngine();
    }
    setIsQuickTesting(true);
    setQuickTestStatus(lang === 'hi' ? '3 सेकंड बोलें... (रिकॉर्डिंग)' : 'Speak now for 3s... (Recording)');

    // Start recording internally
    voiceEngine.startRecording();

    setTimeout(async () => {
      setQuickTestStatus(lang === 'hi' ? 'प्रोसेसिंग...' : 'Processing...');
      const blob = await voiceEngine.stopRecording();
      if (blob) {
        setQuickTestStatus(lang === 'hi' ? 'आपकी बदली हुई आवाज बज रही है 🔊' : 'Playing back your modified voice 🔊');
        const audioUrl = URL.createObjectURL(blob);
        const audio = new Audio(audioUrl);
        audio.onended = () => {
          setIsQuickTesting(false);
          setQuickTestStatus('');
        };
        audio.play();
      } else {
        setIsQuickTesting(false);
        setQuickTestStatus('');
      }
    }, 3200);
  };

  return (
    <section className="cyber-card rounded-2xl p-5 sm:p-6 relative overflow-hidden transition-all duration-300">
      {/* Background ambience */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-orange-500/10 via-amber-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        {/* Left Side: Status Info */}
        <div className="w-full md:w-auto text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-black/60 px-3 py-1 rounded-full border border-white/10 mb-3">
            <span
              className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                isRunning ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'
              }`}
            />
            <span className="text-xs font-semibold tracking-wide text-slate-300">
              {isRunning
                ? lang === 'hi'
                  ? 'इंजन चालू है (LIVE DIRECT MIC)'
                  : 'DSP RUNNING (LIVE DIRECT MIC)'
                : lang === 'hi'
                ? 'माइक बंद है (DISCONNECTED)'
                : 'MIC OFF (DISCONNECTED)'}
            </span>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
            <span className="text-xl sm:text-2xl">{activePresetInfo.icon}</span>
            <h2 className="text-xl sm:text-2xl font-orbitron font-extrabold text-[#FFB800] tracking-wide">
              {lang === 'hi' ? activePresetInfo.nameHi : activePresetInfo.name}
            </h2>
          </div>

          <p className="text-xs text-slate-400 max-w-md leading-relaxed">
            {lang === 'hi'
              ? 'बटन दबाकर माइक चालू करें। फ्री फायर गेम या डिस्कॉर्ड में बिना किसी लैग के अपनी आवाज बदलें।'
              : 'Turn on the mic switch below to stream real-time pitch-shifted audio directly into Free Fire.'}
          </p>

          {/* Quick 3-Second Voice Test Feature */}
          <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-3">
            <button
              onClick={handleQuickTest}
              disabled={isQuickTesting}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-2 transition shadow-sm ${
                isQuickTesting
                  ? 'bg-amber-500/20 border-amber-500 text-amber-300 animate-pulse'
                  : 'bg-slate-800/80 hover:bg-slate-700/80 border-slate-700 text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>
                {isQuickTesting
                  ? quickTestStatus
                  : lang === 'hi'
                  ? '🔊 3-सेकंड टेस्ट (खुद की आवाज सुनें)'
                  : '🔊 Quick 3s Mic Test'}
              </span>
            </button>

            {/* Loopback Toggle Switch */}
            <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-lg border border-white/5">
              <span className="text-xs text-slate-300">
                {lang === 'hi' ? 'ईयरफोन मॉनिटर' : 'Self-Hear'}
              </span>
              <button
                onClick={() => onToggleLoopback(!audioSettingsLoopback)}
                className={`w-9 h-5 flex items-center rounded-full p-0.5 transition-colors ${
                  audioSettingsLoopback ? 'bg-[#FF4D00]' : 'bg-slate-700'
                }`}
                title="Enable to hear yourself in earphones"
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                    audioSettingsLoopback ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Main Switch Button */}
        <div className="flex flex-col items-center shrink-0">
          <button
            onClick={onToggleEngine}
            className={`w-28 h-28 rounded-full flex flex-col items-center justify-center gap-1.5 shadow-2xl transition duration-300 transform active:scale-95 border-4 ${
              isRunning
                ? 'bg-gradient-to-br from-emerald-600 to-emerald-950 border-emerald-400/50 shadow-emerald-500/30'
                : 'bg-gradient-to-br from-red-600 to-red-950 hover:from-red-500 hover:to-red-900 border-red-500/40 shadow-red-500/30'
            }`}
          >
            {isRunning ? (
              <>
                <Mic className="w-8 h-8 text-white animate-bounce" />
                <span className="font-orbitron text-xs font-black tracking-wider text-emerald-100">
                  {lang === 'hi' ? 'STOP' : 'STOP'}
                </span>
              </>
            ) : (
              <>
                <MicOff className="w-8 h-8 text-white" />
                <span className="font-orbitron text-xs font-black tracking-wider text-white">
                  {lang === 'hi' ? 'START' : 'START'}
                </span>
              </>
            )}
          </button>
          <span className="text-[11px] font-semibold text-slate-400 mt-2 tracking-wide">
            {isRunning
              ? lang === 'hi'
                ? '🟢 लाइव बाईपास ऑन'
                : '🟢 Direct Mic Active'
              : lang === 'hi'
              ? 'टैप करके शुरू करें'
              : 'Tap to Activate'}
          </span>
        </div>
      </div>

      {/* Visualizer Canvas Section */}
      <div className="mt-6 bg-black/60 rounded-xl p-3 border border-white/5">
        <div className="flex justify-between items-center mb-1.5 text-[11px] text-slate-400 font-mono">
          <span className="flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-[#FF4D00]" />
            <span>{lang === 'hi' ? 'लाइव ऑडियो फ्रीक्वेंसी स्पेक्ट्रम' : 'LIVE AUDIO FREQUENCY'}</span>
          </span>
          <span className="text-amber-400 font-semibold">
            {isRunning ? `Latency: ${latency} ms (Low-Latency DSP)` : 'Engine Standby'}
          </span>
        </div>

        <canvas
          ref={canvasRef}
          width={640}
          height={80}
          className="w-full h-20 rounded-lg bg-black/50 block"
        />

        {/* Input Microphone Device Selector */}
        {devices.length > 1 && (
          <div className="mt-2.5 flex items-center justify-end gap-2 text-xs text-slate-400">
            <Settings2 className="w-3.5 h-3.5 text-slate-500" />
            <span>{lang === 'hi' ? 'माइक डिवाइस:' : 'Mic Device:'}</span>
            <select
              value={selectedDeviceId}
              onChange={(e) => setSelectedDeviceId(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded px-2 py-1 focus:outline-none focus:border-amber-500 max-w-[220px] truncate"
            >
              {devices.map((d, idx) => (
                <option key={d.deviceId || idx} value={d.deviceId}>
                  {d.label || `Microphone ${idx + 1}`}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </section>
  );
};
