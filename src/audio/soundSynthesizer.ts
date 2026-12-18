/**
 * Procedural Audio Synthesizer for Free Fire Soundboard
 * Generates arcade gaming audio cues directly via Web Audio API.
 */

export function playBooyahSound(ctx: AudioContext, destinationNode: AudioNode) {
  const now = ctx.currentTime;

  // Brass/Synth fanfare chords
  const notes = [440, 554.37, 659.25, 880]; // A major triumphant chord
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq * 0.75, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.15 + idx * 0.04);
    
    // Envelope
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.1);
    gain.gain.setValueAtTime(0.18, now + 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
    
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2500, now);
    filter.frequency.linearRampToValueAtTime(6000, now + 0.3);
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(destinationNode);
    
    osc.start(now);
    osc.stop(now + 1.8);
  });

  // Triumphant sub impact
  const subOsc = ctx.createOscillator();
  const subGain = ctx.createGain();
  subOsc.type = 'sine';
  subOsc.frequency.setValueAtTime(120, now);
  subOsc.frequency.exponentialRampToValueAtTime(35, now + 0.5);
  subGain.gain.setValueAtTime(0.4, now);
  subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
  subOsc.connect(subGain);
  subGain.connect(destinationNode);
  subOsc.start(now);
  subOsc.stop(now + 0.8);
}

export function playHeadshotSound(ctx: AudioContext, destinationNode: AudioNode) {
  const now = ctx.currentTime;

  // Sharp sniper crack (white noise burst)
  const bufferSize = ctx.sampleRate * 0.2;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.setValueAtTime(2400, now);
  noiseFilter.Q.setValueAtTime(3, now);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.6, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(destinationNode);

  noise.start(now);
  noise.stop(now + 0.2);

  // Metallic helmet ding / bell hit
  const bellOsc = ctx.createOscillator();
  const bellGain = ctx.createGain();
  bellOsc.type = 'triangle';
  bellOsc.frequency.setValueAtTime(1760, now + 0.02); // A6
  bellGain.gain.setValueAtTime(0, now);
  bellGain.gain.setValueAtTime(0.35, now + 0.02);
  bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

  bellOsc.connect(bellGain);
  bellGain.connect(destinationNode);
  bellOsc.start(now + 0.02);
  bellOsc.stop(now + 1.0);
}

export function playEnemyAheadSound(ctx: AudioContext, destinationNode: AudioNode) {
  const now = ctx.currentTime;

  // High ping double pulse
  [0, 0.12].forEach((offset) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1300, now + offset);
    osc.frequency.exponentialRampToValueAtTime(2200, now + offset + 0.08);

    gain.gain.setValueAtTime(0.28, now + offset);
    gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.1);

    osc.connect(gain);
    gain.connect(destinationNode);
    osc.start(now + offset);
    osc.stop(now + offset + 0.12);
  });
}

export function playRushSound(ctx: AudioContext, destinationNode: AudioNode) {
  const now = ctx.currentTime;

  // Aggressive war horn synth
  const osc = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc.type = 'sawtooth';
  osc2.type = 'square';
  osc.frequency.setValueAtTime(140, now);
  osc.frequency.exponentialRampToValueAtTime(280, now + 0.4);
  osc2.frequency.setValueAtTime(142, now);
  osc2.frequency.exponentialRampToValueAtTime(284, now + 0.4);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(600, now);
  filter.frequency.exponentialRampToValueAtTime(3200, now + 0.35);

  gain.gain.setValueAtTime(0.35, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

  osc.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(destinationNode);

  osc.start(now);
  osc2.start(now);
  osc.stop(now + 0.65);
  osc2.stop(now + 0.65);
}

export function playCoverMeSound(ctx: AudioContext, destinationNode: AudioNode) {
  const now = ctx.currentTime;

  // Military tactical beep sequence
  [600, 800, 1000].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + idx * 0.08;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.2, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.06);

    osc.connect(gain);
    gain.connect(destinationNode);
    osc.start(start);
    osc.stop(start + 0.07);
  });
}

export function playQuadraKillSound(ctx: AudioContext, destinationNode: AudioNode) {
  const now = ctx.currentTime;

  // Epic multi-kill laser beam + sub bass rumble
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(800, now);
  osc.frequency.exponentialRampToValueAtTime(80, now + 0.6);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(3000, now);
  filter.frequency.exponentialRampToValueAtTime(400, now + 0.6);

  gain.gain.setValueAtTime(0.35, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(destinationNode);

  osc.start(now);
  osc.stop(now + 0.9);
}

export function playMedkitSound(ctx: AudioContext, destinationNode: AudioNode) {
  const now = ctx.currentTime;

  // Healing heart pulse chime
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + i * 0.1;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.22, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.4);

    osc.connect(gain);
    gain.connect(destinationNode);
    osc.start(start);
    osc.stop(start + 0.45);
  });
}

export function playEmoteLaughSound(ctx: AudioContext, destinationNode: AudioNode) {
  const now = ctx.currentTime;

  // Playful staccato giggles
  const pitches = [400, 480, 540, 480, 560, 490, 600];
  pitches.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + i * 0.08;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);
    osc.frequency.linearRampToValueAtTime(freq + 40, start + 0.04);

    gain.gain.setValueAtTime(0.2, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.06);

    osc.connect(gain);
    gain.connect(destinationNode);
    osc.start(start);
    osc.stop(start + 0.07);
  });
}
