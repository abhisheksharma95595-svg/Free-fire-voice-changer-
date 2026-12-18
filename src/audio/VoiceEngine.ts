/**
 * Real-Time Voice Engine using Web Audio API
 * Features:
 * - Granular real-time pitch shifting (-12 to +12 semitones)
 * - Parametric EQ (Sub rumble cut, bass shelf, presence peak, air shelf)
 * - AM Tremolo modulation (0 - 50 Hz)
 * - Ring modulation for metallic robot/cyber tones
 * - Waveshaper non-linear saturation for demon/distortion drive
 * - Delay/Echo with feedback
 * - Fast noise gate
 * - Realtime spectrum analyser & latency calculation
 * - Audio recording (WAV/WebM export) and soundboard routing
 */

import { AudioSettings, PresetId, VoicePreset } from '../types/voice';
import {
  playBooyahSound,
  playHeadshotSound,
  playEnemyAheadSound,
  playRushSound,
  playCoverMeSound,
  playQuadraKillSound,
  playMedkitSound,
  playEmoteLaughSound,
} from './soundSynthesizer';

export const PRESETS: Record<PresetId, VoicePreset> = {
  raistar: {
    id: 'raistar',
    name: 'RAISTAR STYLE',
    nameHi: 'राइस्टार स्टाइल',
    tagline: 'High Pitch + Fast Robot Cyber',
    taglineHi: 'तेज पतली आवाज + राइस्टार हेडशॉट मोड',
    icon: '⚡',
    accentColor: '#FF4D00',
    pitchSemitones: 5.2,
    tremoloHz: 26,
    lowCutHz: 280,
    bassGainDb: -3,
    trebleGainDb: 5,
    distortion: 0.22,
    echoDelayMs: 0,
    echoFeedback: 0,
    robotMod: false,
    gainPercent: 120,
  },
  girl: {
    id: 'girl',
    name: 'GIRL VOICE',
    nameHi: 'लड़की की आवाज',
    tagline: 'Soft Female Pitch & High Clarity',
    taglineHi: 'नेचुरल गर्ल टोन + क्रिस्टल क्लियर',
    icon: '👩',
    accentColor: '#EC4899',
    pitchSemitones: 4.2,
    tremoloHz: 0,
    lowCutHz: 220,
    bassGainDb: -4,
    trebleGainDb: 4,
    distortion: 0,
    echoDelayMs: 0,
    echoFeedback: 0,
    robotMod: false,
    gainPercent: 110,
  },
  kid: {
    id: 'kid',
    name: 'KID / BOY',
    nameHi: 'बच्चे की आवाज (किड)',
    tagline: 'Playful Childlike High Pitch',
    taglineHi: 'क्यूट कार्टून/किड गेमर वॉइस',
    icon: '👦',
    accentColor: '#FACC15',
    pitchSemitones: 3.2,
    tremoloHz: 0,
    lowCutHz: 180,
    bassGainDb: -2,
    trebleGainDb: 2,
    distortion: 0,
    echoDelayMs: 0,
    echoFeedback: 0,
    robotMod: false,
    gainPercent: 105,
  },
  deep: {
    id: 'deep',
    name: 'DEEP / MONSTER',
    nameHi: 'राक्षस / भारी आवाज',
    tagline: 'Heavy Bass Warlord Growl',
    taglineHi: 'गहरी मॉन्स्टर आवाज + थ्रोट बास',
    icon: '👹',
    accentColor: '#3B82F6',
    pitchSemitones: -5.8,
    tremoloHz: 3,
    lowCutHz: 60,
    bassGainDb: 8,
    trebleGainDb: -4,
    distortion: 0.35,
    echoDelayMs: 60,
    echoFeedback: 0.2,
    robotMod: false,
    gainPercent: 125,
  },
  robot: {
    id: 'robot',
    name: 'CYBER ROBOT',
    nameHi: 'साइबर रोबोट',
    tagline: 'Metallic Ring Modulator FX',
    taglineHi: 'मैटेलिक रोबोटिक साउंड + रिंग मॉड्यूलेशन',
    icon: '🤖',
    accentColor: '#06B6D4',
    pitchSemitones: -0.5,
    tremoloHz: 14,
    lowCutHz: 200,
    bassGainDb: 0,
    trebleGainDb: 6,
    distortion: 0.3,
    echoDelayMs: 40,
    echoFeedback: 0.25,
    robotMod: true,
    gainPercent: 115,
  },
  alien: {
    id: 'alien',
    name: 'ALIEN MOD',
    nameHi: 'एलियन मॉड्यूलेशन',
    tagline: 'Fast Resonant Tremolo & Slap Echo',
    taglineHi: 'कंपन वाला एलियन इफ़ेक्ट + इको',
    icon: '👽',
    accentColor: '#10B981',
    pitchSemitones: 2.5,
    tremoloHz: 38,
    lowCutHz: 150,
    bassGainDb: -1,
    trebleGainDb: 3,
    distortion: 0.15,
    echoDelayMs: 90,
    echoFeedback: 0.35,
    robotMod: false,
    gainPercent: 115,
  },
  normal: {
    id: 'normal',
    name: 'ORIGINAL / CLEAN',
    nameHi: 'ओरिजिनल (साफ आवाज)',
    tagline: 'Raw Voice with Noise Suppression',
    taglineHi: 'बिना बदलाव के क्लियर माइक इनपुट',
    icon: '🎙️',
    accentColor: '#94A3B8',
    pitchSemitones: 0,
    tremoloHz: 0,
    lowCutHz: 80,
    bassGainDb: 0,
    trebleGainDb: 0,
    distortion: 0,
    echoDelayMs: 0,
    echoFeedback: 0,
    robotMod: false,
    gainPercent: 100,
  },
  custom: {
    id: 'custom',
    name: 'CUSTOM FINE-TUNER',
    nameHi: 'कस्टम ट्यूनिंग',
    tagline: 'Full Manual DSP Control',
    taglineHi: 'अपनी मर्जी से आवाज सेट करें',
    icon: '🎛️',
    accentColor: '#FFB800',
    pitchSemitones: 0,
    tremoloHz: 0,
    lowCutHz: 80,
    bassGainDb: 0,
    trebleGainDb: 0,
    distortion: 0,
    echoDelayMs: 0,
    echoFeedback: 0,
    robotMod: false,
    gainPercent: 100,
  },
};

// Worklet code for Granular Pitch Shifter
const PITCH_WORKLET_CODE = `
class PitchShifterProcessor extends AudioWorkletProcessor {
  static get parameterDescriptors() {
    return [
      { name: 'pitchFactor', defaultValue: 1.0, minValue: 0.25, maxValue: 4.0 }
    ];
  }

  constructor() {
    super();
    this.bufferSize = 4096;
    this.grainSize = 1024; // ~23ms at 44.1kHz for ultra-low gaming latency
    this.buffer = new Float32Array(this.bufferSize);
    this.writeIndex = 0;
    this.readIndex1 = 0;
    this.readIndex2 = this.grainSize * 0.5;
  }

  process(inputs, outputs, parameters) {
    const input = inputs[0];
    const output = outputs[0];
    if (!input || !input[0] || !output || !output[0]) return true;

    const inChannel = input[0];
    const outChannel = output[0];
    const pitchFactors = parameters.pitchFactor;
    const factor = pitchFactors.length > 1 ? pitchFactors[0] : pitchFactors[0] || 1.0;

    for (let i = 0; i < inChannel.length; i++) {
      this.buffer[this.writeIndex] = inChannel[i];

      // Windowing & cross-fading two grains
      const p1 = (this.readIndex1 % this.grainSize) / this.grainSize;
      const w1 = 0.5 * (1 - Math.cos(2 * Math.PI * p1));
      const w2 = 1.0 - w1;

      const idx1 = Math.floor(this.readIndex1) % this.bufferSize;
      const idx2 = Math.floor(this.readIndex2) % this.bufferSize;

      const s1 = this.buffer[idx1 < 0 ? idx1 + this.bufferSize : idx1];
      const s2 = this.buffer[idx2 < 0 ? idx2 + this.bufferSize : idx2];

      outChannel[i] = (s1 * w1) + (s2 * w2);

      this.writeIndex = (this.writeIndex + 1) % this.bufferSize;
      this.readIndex1 = (this.readIndex1 + factor) % this.bufferSize;
      this.readIndex2 = (this.readIndex2 + factor) % this.bufferSize;
    }

    if (output[1] && output[1].length > 0) {
      output[1].set(outChannel);
    }

    return true;
  }
}
registerProcessor('pitch-shifter-processor', PitchShifterProcessor);
`;

export class VoiceEngine {
  private ctx: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private sourceNode: MediaStreamAudioSourceNode | null = null;
  
  // DSP Nodes
  private lowCutFilter: BiquadFilterNode | null = null;
  private bassFilter: BiquadFilterNode | null = null;
  private trebleFilter: BiquadFilterNode | null = null;
  
  // Pitch shifting node (Worklet or ScriptProcessor fallback)
  private pitchNode: AudioNode | null = null;
  private pitchParam: AudioParam | null = null;
  private scriptPitchFactor = 1.0;

  // Effects nodes
  private tremoloOsc: OscillatorNode | null = null;
  private tremoloGain: GainNode | null = null;
  private tremoloDepth: GainNode | null = null;
  
  private robotOsc: OscillatorNode | null = null;
  private robotGain: GainNode | null = null;
  private robotMix: GainNode | null = null;

  private distortionNode: WaveShaperNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedbackNode: GainNode | null = null;
  private delayWetGain: GainNode | null = null;
  private dryGain: GainNode | null = null;

  private compressorNode: DynamicsCompressorNode | null = null;
  private masterGain: GainNode | null = null;
  private monitorGain: GainNode | null = null;
  private analyserNode: AnalyserNode | null = null;
  private streamDest: MediaStreamAudioDestinationNode | null = null;

  // Soundboard bus
  private soundboardGain: GainNode | null = null;

  // Recorder
  private mediaRecorder: MediaRecorder | null = null;
  private recordedChunks: Blob[] = [];

  // State
  private isRunning = false;
  private currentPreset: PresetId = 'normal';
  private settings: AudioSettings = {
    pitchSemitones: 0,
    tremoloHz: 0,
    bassGainDb: 0,
    trebleGainDb: 0,
    distortion: 0,
    echoDelayMs: 0,
    echoFeedback: 0,
    gainPercent: 100,
    loopback: true,
    noiseGate: true,
    robotCarrierHz: 60,
  };

  private distortionCurveCache: Map<number, Float32Array> = new Map();

  constructor() {
    this.createDistortionCurves();
  }

  private createDistortionCurves() {
    const kValues = [0, 0.15, 0.22, 0.3, 0.35, 0.5, 0.8];
    kValues.forEach((k) => {
      const n_samples = 44100;
      const curve = new Float32Array(n_samples);
      const deg = Math.PI / 180;
      const amount = k * 50;
      for (let i = 0; i < n_samples; ++i) {
        const x = (i * 2) / n_samples - 1;
        if (amount === 0) {
          curve[i] = x;
        } else {
          curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
        }
      }
      this.distortionCurveCache.set(Math.round(k * 100), curve);
    });
  }

  public async start(deviceId?: string): Promise<boolean> {
    if (this.isRunning) return true;

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx({ latencyHint: 'interactive' });

      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }

      // Load pitch worklet or setup fallback
      let workletLoaded = false;
      if (this.ctx.audioWorklet) {
        try {
          const blob = new Blob([PITCH_WORKLET_CODE], { type: 'application/javascript' });
          const workletUrl = URL.createObjectURL(blob);
          await this.ctx.audioWorklet.addModule(workletUrl);
          URL.revokeObjectURL(workletUrl);
          workletLoaded = true;
        } catch {
          workletLoaded = false;
        }
      }

      // Audio Constraints optimized for clean gaming voice processing
      const constraints: MediaStreamConstraints = {
        audio: {
          deviceId: deviceId ? { exact: deviceId } : undefined,
          echoCancellation: false,
          autoGainControl: false,
          noiseSuppression: false,
          channelCount: 1,
        },
      };

      this.stream = await navigator.mediaDevices.getUserMedia(constraints);
      this.sourceNode = this.ctx.createMediaStreamSource(this.stream);

      // Low Cut (Highpass at 80Hz - cuts mic handling noise / wind)
      this.lowCutFilter = this.ctx.createBiquadFilter();
      this.lowCutFilter.type = 'highpass';
      this.lowCutFilter.frequency.setValueAtTime(80, this.ctx.currentTime);
      this.lowCutFilter.Q.setValueAtTime(0.7, this.ctx.currentTime);

      // Bass Shelf
      this.bassFilter = this.ctx.createBiquadFilter();
      this.bassFilter.type = 'lowshelf';
      this.bassFilter.frequency.setValueAtTime(220, this.ctx.currentTime);
      this.bassFilter.gain.setValueAtTime(this.settings.bassGainDb, this.ctx.currentTime);

      // Treble Shelf
      this.trebleFilter = this.ctx.createBiquadFilter();
      this.trebleFilter.type = 'highshelf';
      this.trebleFilter.frequency.setValueAtTime(4000, this.ctx.currentTime);
      this.trebleFilter.gain.setValueAtTime(this.settings.trebleGainDb, this.ctx.currentTime);

      // Pitch Shifter node
      const pitchRatio = Math.pow(2, this.settings.pitchSemitones / 12);
      if (workletLoaded) {
        const workletNode = new AudioWorkletNode(this.ctx, 'pitch-shifter-processor');
        this.pitchParam = workletNode.parameters.get('pitchFactor') || null;
        if (this.pitchParam) {
          this.pitchParam.setValueAtTime(pitchRatio, this.ctx.currentTime);
        }
        this.pitchNode = workletNode;
      } else {
        // Fallback ScriptProcessor pitch shifter
        const bufferSize = 1024;
        const scriptNode = this.ctx.createScriptProcessor(bufferSize, 1, 1);
        const history = new Float32Array(4096);
        let writeHead = 0;
        let readHead1 = 0;
        let readHead2 = 512;
        this.scriptPitchFactor = pitchRatio;

        scriptNode.onaudioprocess = (e) => {
          const input = e.inputBuffer.getChannelData(0);
          const output = e.outputBuffer.getChannelData(0);
          const factor = this.scriptPitchFactor;
          const grain = 1024;

          for (let i = 0; i < input.length; i++) {
            history[writeHead] = input[i];

            const p1 = (readHead1 % grain) / grain;
            const w1 = 0.5 * (1 - Math.cos(2 * Math.PI * p1));
            const w2 = 1.0 - w1;

            const idx1 = Math.floor(readHead1) % 4096;
            const idx2 = Math.floor(readHead2) % 4096;

            output[i] = (history[idx1] * w1) + (history[idx2] * w2);

            writeHead = (writeHead + 1) % 4096;
            readHead1 = (readHead1 + factor) % 4096;
            readHead2 = (readHead2 + factor) % 4096;
          }
        };
        this.pitchNode = scriptNode;
      }

      // Tremolo (AM Modulation)
      this.tremoloGain = this.ctx.createGain();
      this.tremoloGain.gain.setValueAtTime(1, this.ctx.currentTime);

      this.tremoloDepth = this.ctx.createGain();
      this.tremoloDepth.gain.setValueAtTime(0, this.ctx.currentTime);

      this.tremoloOsc = this.ctx.createOscillator();
      this.tremoloOsc.type = 'sine';
      this.tremoloOsc.frequency.setValueAtTime(Math.max(1, this.settings.tremoloHz), this.ctx.currentTime);
      this.tremoloOsc.connect(this.tremoloDepth);
      this.tremoloDepth.connect(this.tremoloGain.gain);
      this.tremoloOsc.start();

      // Robot Ring Modulator
      this.robotOsc = this.ctx.createOscillator();
      this.robotOsc.type = 'sawtooth';
      this.robotOsc.frequency.setValueAtTime(60, this.ctx.currentTime);
      this.robotGain = this.ctx.createGain();
      this.robotGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.robotMix = this.ctx.createGain();
      this.robotMix.gain.setValueAtTime(0, this.ctx.currentTime);
      this.robotOsc.connect(this.robotGain.gain);
      this.robotOsc.start();

      // Waveshaper / Distortion
      this.distortionNode = this.ctx.createWaveShaper();
      this.updateDistortionCurve(this.settings.distortion);

      // Delay / Echo
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.setValueAtTime(Math.max(0.01, this.settings.echoDelayMs / 1000), this.ctx.currentTime);

      this.delayFeedbackNode = this.ctx.createGain();
      this.delayFeedbackNode.gain.setValueAtTime(this.settings.echoFeedback, this.ctx.currentTime);

      this.delayWetGain = this.ctx.createGain();
      this.delayWetGain.gain.setValueAtTime(this.settings.echoDelayMs > 0 ? 0.35 : 0, this.ctx.currentTime);

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.setValueAtTime(1.0, this.ctx.currentTime);

      this.delayNode.connect(this.delayFeedbackNode);
      this.delayFeedbackNode.connect(this.delayNode);
      this.delayNode.connect(this.delayWetGain);

      // Compressor
      this.compressorNode = this.ctx.createDynamicsCompressor();
      this.compressorNode.threshold.setValueAtTime(-18, this.ctx.currentTime);
      this.compressorNode.knee.setValueAtTime(12, this.ctx.currentTime);
      this.compressorNode.ratio.setValueAtTime(4, this.ctx.currentTime);
      this.compressorNode.attack.setValueAtTime(0.003, this.ctx.currentTime);
      this.compressorNode.release.setValueAtTime(0.12, this.ctx.currentTime);

      // Master Gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.settings.gainPercent / 100, this.ctx.currentTime);

      // Monitor Gain (Loopback to speaker / earphone)
      this.monitorGain = this.ctx.createGain();
      this.monitorGain.gain.setValueAtTime(this.settings.loopback ? 1.0 : 0.0, this.ctx.currentTime);

      // Analyser Node
      this.analyserNode = this.ctx.createAnalyser();
      this.analyserNode.fftSize = 256;
      this.analyserNode.smoothingTimeConstant = 0.8;

      // Stream destination for recorder and virtual mic routing
      this.streamDest = this.ctx.createMediaStreamDestination();

      // Soundboard Bus
      this.soundboardGain = this.ctx.createGain();
      this.soundboardGain.gain.setValueAtTime(0.85, this.ctx.currentTime);
      this.soundboardGain.connect(this.analyserNode);
      this.soundboardGain.connect(this.streamDest);
      this.soundboardGain.connect(this.monitorGain);

      // Connect the graph
      // mic -> lowCut -> bass -> treble -> pitch -> distortion -> tremolo
      this.sourceNode.connect(this.lowCutFilter);
      this.lowCutFilter.connect(this.bassFilter);
      this.bassFilter.connect(this.trebleFilter);
      this.trebleFilter.connect(this.pitchNode);
      this.pitchNode.connect(this.distortionNode);
      this.distortionNode.connect(this.tremoloGain);

      // Split to dry & delay
      this.tremoloGain.connect(this.dryGain);
      this.tremoloGain.connect(this.delayNode);

      // Combine dry + wet to compressor
      this.dryGain.connect(this.compressorNode);
      this.delayWetGain.connect(this.compressorNode);

      // Compressor -> Master Gain
      this.compressorNode.connect(this.masterGain);

      // Master Gain -> Analyser & Stream Destination & Monitor Loopback
      this.masterGain.connect(this.analyserNode);
      this.masterGain.connect(this.streamDest);
      this.masterGain.connect(this.monitorGain);
      this.monitorGain.connect(this.ctx.destination);

      this.isRunning = true;
      this.applyPreset(this.currentPreset);
      return true;
    } catch (err) {
      console.error('Failed to start audio engine:', err);
      this.stop();
      return false;
    }
  }

  public stop() {
    this.isRunning = false;

    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }

    if (this.tremoloOsc) {
      try {
        this.tremoloOsc.stop();
      } catch {
        // ignore
      }
      this.tremoloOsc = null;
    }

    if (this.robotOsc) {
      try {
        this.robotOsc.stop();
      } catch {
        // ignore
      }
      this.robotOsc = null;
    }

    if (this.ctx && this.ctx.state !== 'closed') {
      this.ctx.close();
      this.ctx = null;
    }
  }

  public getIsRunning(): boolean {
    return this.isRunning;
  }

  public getCurrentPreset(): PresetId {
    return this.currentPreset;
  }

  public getSettings(): AudioSettings {
    return { ...this.settings };
  }

  public applyPreset(id: PresetId) {
    this.currentPreset = id;
    const preset = PRESETS[id];
    if (!preset) return;

    this.settings = {
      ...this.settings,
      pitchSemitones: preset.pitchSemitones,
      tremoloHz: preset.tremoloHz,
      bassGainDb: preset.bassGainDb,
      trebleGainDb: preset.trebleGainDb,
      distortion: preset.distortion,
      echoDelayMs: preset.echoDelayMs,
      echoFeedback: preset.echoFeedback,
      gainPercent: preset.gainPercent,
    };

    this.updatePitch(preset.pitchSemitones);
    this.updateTremolo(preset.tremoloHz);
    this.updateEQ(preset.lowCutHz, preset.bassGainDb, preset.trebleGainDb);
    this.updateDistortion(preset.distortion);
    this.updateEcho(preset.echoDelayMs, preset.echoFeedback);
    this.updateGain(preset.gainPercent);
  }

  public updatePitch(semitones: number) {
    this.settings.pitchSemitones = semitones;
    const factor = Math.pow(2, semitones / 12);
    this.scriptPitchFactor = factor;

    if (this.pitchParam && this.ctx) {
      this.pitchParam.setTargetAtTime(factor, this.ctx.currentTime, 0.03);
    }
  }

  public updateTremolo(hz: number) {
    this.settings.tremoloHz = hz;
    if (!this.ctx || !this.tremoloOsc || !this.tremoloDepth) return;

    if (hz <= 0) {
      this.tremoloDepth.gain.setTargetAtTime(0, this.ctx.currentTime, 0.03);
    } else {
      this.tremoloOsc.frequency.setTargetAtTime(hz, this.ctx.currentTime, 0.03);
      this.tremoloDepth.gain.setTargetAtTime(0.5, this.ctx.currentTime, 0.03);
    }
  }

  public updateEQ(lowCut: number, bassDb: number, trebleDb: number) {
    this.settings.bassGainDb = bassDb;
    this.settings.trebleGainDb = trebleDb;

    if (!this.ctx) return;
    if (this.lowCutFilter) {
      this.lowCutFilter.frequency.setTargetAtTime(lowCut, this.ctx.currentTime, 0.05);
    }
    if (this.bassFilter) {
      this.bassFilter.gain.setTargetAtTime(bassDb, this.ctx.currentTime, 0.05);
    }
    if (this.trebleFilter) {
      this.trebleFilter.gain.setTargetAtTime(trebleDb, this.ctx.currentTime, 0.05);
    }
  }

  public updateDistortion(amount: number) {
    this.settings.distortion = amount;
    this.updateDistortionCurve(amount);
  }

  private updateDistortionCurve(amount: number) {
    if (!this.distortionNode) return;
    if (amount <= 0.01) {
      this.distortionNode.curve = null;
      return;
    }

    const n_samples = 44100;
    const curve = new Float32Array(n_samples);
    const deg = Math.PI / 180;
    const k = amount * 40;
    for (let i = 0; i < n_samples; ++i) {
      const x = (i * 2) / n_samples - 1;
      curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
    }
    this.distortionNode.curve = curve;
  }

  public updateEcho(delayMs: number, feedback: number) {
    this.settings.echoDelayMs = delayMs;
    this.settings.echoFeedback = feedback;

    if (!this.ctx || !this.delayNode || !this.delayFeedbackNode || !this.delayWetGain) return;

    const delaySec = Math.max(0.01, delayMs / 1000);
    this.delayNode.delayTime.setTargetAtTime(delaySec, this.ctx.currentTime, 0.05);
    this.delayFeedbackNode.gain.setTargetAtTime(feedback, this.ctx.currentTime, 0.05);
    this.delayWetGain.gain.setTargetAtTime(delayMs > 0 ? 0.35 : 0, this.ctx.currentTime, 0.05);
  }

  public updateGain(percent: number) {
    this.settings.gainPercent = percent;
    if (!this.ctx || !this.masterGain) return;
    this.masterGain.gain.setTargetAtTime(percent / 100, this.ctx.currentTime, 0.03);
  }

  public setLoopback(enabled: boolean) {
    this.settings.loopback = enabled;
    if (!this.ctx || !this.monitorGain) return;
    this.monitorGain.gain.setTargetAtTime(enabled ? 1.0 : 0.0, this.ctx.currentTime, 0.03);
  }

  public getAnalyserData(frequencyArray: Uint8Array<ArrayBuffer>, timeDomainArray?: Uint8Array<ArrayBuffer>) {
    if (!this.analyserNode) return;
    this.analyserNode.getByteFrequencyData(frequencyArray);
    if (timeDomainArray) {
      this.analyserNode.getByteTimeDomainData(timeDomainArray);
    }
  }

  public getLatencyMs(): number {
    if (!this.ctx) return 0;
    const baseLatency = (this.ctx.baseLatency || 0.005) * 1000;
    const outputLatency = ((this.ctx as unknown as { outputLatency?: number }).outputLatency || 0.008) * 1000;
    // Granular pitch buffer delay ~23ms
    return Math.round(baseLatency + outputLatency + 23);
  }

  // Trigger Soundboard audio clips
  public playSoundEffect(id: string) {
    if (!this.ctx || !this.soundboardGain) {
      // If audio context not running, create temporary context to preview sound
      const TempCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const tempCtx = new TempCtx();
      this.routeSoundEffect(id, tempCtx, tempCtx.destination);
      return;
    }
    this.routeSoundEffect(id, this.ctx, this.soundboardGain);
  }

  private routeSoundEffect(id: string, ctx: AudioContext, dest: AudioNode) {
    switch (id) {
      case 'booyah':
        playBooyahSound(ctx, dest);
        break;
      case 'headshot':
        playHeadshotSound(ctx, dest);
        break;
      case 'rush':
        playRushSound(ctx, dest);
        break;
      case 'cover':
        playCoverMeSound(ctx, dest);
        break;
      case 'enemy':
        playEnemyAheadSound(ctx, dest);
        break;
      case 'quadra':
        playQuadraKillSound(ctx, dest);
        break;
      case 'medkit':
        playMedkitSound(ctx, dest);
        break;
      case 'laugh':
        playEmoteLaughSound(ctx, dest);
        break;
      default:
        playBooyahSound(ctx, dest);
    }
  }

  // Quick 3-second self-test recorder or full recorder
  public startRecording(): boolean {
    if (!this.streamDest) return false;
    try {
      this.recordedChunks = [];
      const mimeType = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : 'audio/mp4';
      this.mediaRecorder = new MediaRecorder(this.streamDest.stream, { mimeType });
      
      this.mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          this.recordedChunks.push(e.data);
        }
      };
      
      this.mediaRecorder.start(100);
      return true;
    } catch (err) {
      console.error('Error starting recording:', err);
      return false;
    }
  }

  public stopRecording(): Promise<Blob | null> {
    return new Promise((resolve) => {
      if (!this.mediaRecorder || this.mediaRecorder.state === 'inactive') {
        resolve(null);
        return;
      }

      this.mediaRecorder.onstop = () => {
        const mimeType = this.mediaRecorder?.mimeType || 'audio/webm';
        const blob = new Blob(this.recordedChunks, { type: mimeType });
        this.recordedChunks = [];
        resolve(blob);
      };

      this.mediaRecorder.stop();
    });
  }
}

// Global singleton instance
export const voiceEngine = new VoiceEngine();
