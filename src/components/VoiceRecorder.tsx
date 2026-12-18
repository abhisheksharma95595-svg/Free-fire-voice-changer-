import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Play, Pause, Download, Trash2, FileAudio } from 'lucide-react';
import { voiceEngine } from '../audio/VoiceEngine';

interface VoiceRecorderProps {
  lang: 'hi' | 'en';
  isRunning: boolean;
  onEnsureEngineStarted: () => Promise<boolean>;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({
  lang,
  isRunning,
  onEnsureEngineStarted,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordDuration, setRecordDuration] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const handleStartRecording = async () => {
    if (!isRunning) {
      const ok = await onEnsureEngineStarted();
      if (!ok) return;
    }

    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }

    const started = voiceEngine.startRecording();
    if (started) {
      setIsRecording(true);
      setRecordDuration(0);
      timerRef.current = window.setInterval(() => {
        setRecordDuration((prev) => prev + 1);
      }, 1000);
    }
  };

  const handleStopRecording = async () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setIsRecording(false);
    const blob = await voiceEngine.stopRecording();
    if (blob) {
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
    }
  };

  const handleTogglePlay = () => {
    if (!audioRef.current || !audioUrl) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <section id="recorder-section" className="cyber-card rounded-2xl p-5 sm:p-6 bg-[#12121D]/90">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <FileAudio className="w-4 h-4 text-[#FF4D00]" />
          <h3 className="font-orbitron font-bold text-sm text-slate-100">
            {lang === 'hi' ? 'वॉइस क्लिप रिकॉर्डर & डाउनलोड' : 'VOICE CLIP RECORDER & EXPORT'}
          </h3>
        </div>
        <span className="text-[10px] font-mono text-slate-400 bg-black/40 px-2 py-0.5 rounded border border-white/10">
          HD Audio Capture
        </span>
      </div>

      <p className="text-xs text-slate-400 mb-5">
        {lang === 'hi'
          ? 'अपनी बदली हुई आवाज़ (राइस्टार, लड़की, मॉन्स्टर) में डायलॉग बोलकर रिकॉर्ड करें और व्हाट्सएप या यूट्यूब शॉर्ट्स के लिए डाउनलोड करें:'
          : 'Record customized voice clips with your active preset and export audio files directly:'}
      </p>

      <div className="bg-black/50 p-4 rounded-xl border border-white/5 flex flex-col items-center justify-center gap-4">
        {/* Recording Status / Timer */}
        <div className="flex items-center gap-2.5">
          {isRecording ? (
            <>
              <span className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
              <span className="font-orbitron text-red-400 font-bold text-sm">
                REC {formatTime(recordDuration)}
              </span>
            </>
          ) : (
            <span className="text-xs text-slate-400 font-mono">
              {audioUrl ? (lang === 'hi' ? 'क्लिप तैयार है' : 'Clip Ready for Playback') : (lang === 'hi' ? 'रिकॉर्ड करने के लिए तैयार' : 'Ready to record')}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {!isRecording ? (
            <button
              onClick={handleStartRecording}
              className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-orbitron font-bold text-xs rounded-lg flex items-center gap-2 shadow-lg shadow-red-600/20 active:scale-95 transition"
            >
              <Mic className="w-4 h-4" />
              <span>{lang === 'hi' ? 'रिकॉर्डिंग शुरू करें' : 'Start Recording'}</span>
            </button>
          ) : (
            <button
              onClick={handleStopRecording}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-orbitron font-bold text-xs rounded-lg flex items-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95 transition"
            >
              <Square className="w-4 h-4 fill-black" />
              <span>{lang === 'hi' ? 'रिकॉर्डिंग रोकें' : 'Stop Recording'}</span>
            </button>
          )}

          {audioUrl && !isRecording && (
            <>
              <button
                onClick={handleTogglePlay}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-100 font-orbitron font-bold text-xs rounded-lg border border-slate-700 flex items-center gap-2 transition"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? (lang === 'hi' ? 'पॉज' : 'Pause') : (lang === 'hi' ? 'सुनें' : 'Play')}</span>
              </button>

              <a
                href={audioUrl}
                download={`ff_voice_clip_${Date.now()}.webm`}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-orbitron font-bold text-xs rounded-lg flex items-center gap-2 shadow-lg shadow-emerald-600/20 transition"
              >
                <Download className="w-4 h-4" />
                <span>{lang === 'hi' ? 'ऑडियो डाउनलोड करें' : 'Download Audio'}</span>
              </a>

              <button
                onClick={() => {
                  URL.revokeObjectURL(audioUrl);
                  setAudioUrl(null);
                }}
                className="p-2 text-slate-400 hover:text-red-400 transition"
                title="Delete recording"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {audioUrl && (
          <audio
            ref={audioRef}
            src={audioUrl}
            onTimeUpdate={() => {
              if (audioRef.current) {
                setPlaybackTime(audioRef.current.currentTime);
              }
            }}
            onLoadedMetadata={() => {
              if (audioRef.current) {
                setAudioDuration(audioRef.current.duration);
              }
            }}
            onEnded={() => setIsPlaying(false)}
            className="hidden"
          />
        )}
      </div>
    </section>
  );
};
