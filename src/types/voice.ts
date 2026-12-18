export type PresetId = 'raistar' | 'girl' | 'kid' | 'deep' | 'robot' | 'alien' | 'normal' | 'custom';

export interface VoicePreset {
  id: PresetId;
  name: string;
  nameHi: string;
  tagline: string;
  taglineHi: string;
  icon: string;
  accentColor: string;
  pitchSemitones: number;
  tremoloHz: number;
  lowCutHz: number;
  bassGainDb: number;
  trebleGainDb: number;
  distortion: number;
  echoDelayMs: number;
  echoFeedback: number;
  robotMod: boolean;
  gainPercent: number;
}

export interface AudioSettings {
  pitchSemitones: number;
  tremoloHz: number;
  bassGainDb: number;
  trebleGainDb: number;
  distortion: number;
  echoDelayMs: number;
  echoFeedback: number;
  gainPercent: number;
  loopback: boolean;
  noiseGate: boolean;
  robotCarrierHz: number;
}

export interface SoundboardItem {
  id: string;
  label: string;
  labelHi: string;
  category: 'gameplay' | 'squad' | 'reaction';
  icon: string;
  color: string;
}
