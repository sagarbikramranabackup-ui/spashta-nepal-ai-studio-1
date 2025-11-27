
// Synthesize a brass temple bell sound using Web Audio API
// This avoids external assets (CDNs) and provides instant feedback
export const playSacredBell = () => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    const t = ctx.currentTime;

    const oscillators: OscillatorNode[] = [];
    const gains: GainNode[] = [];

    // Fundamental frequency (approx. C5) and overtones for a brass bell
    const ratios = [1, 1.5, 1.9, 2.4, 2.9, 3.5];
    const baseFreq = 523.25; 

    ratios.forEach((ratio, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.value = baseFreq * ratio;

      // Envelope
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(i === 0 ? 0.5 : 0.1 / (i + 1), t + 0.02); // Attack
      gain.gain.exponentialRampToValueAtTime(0.001, t + (i === 0 ? 3 : 1.5)); // Decay (longer for fundamental)

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + 4);

      oscillators.push(osc);
      gains.push(gain);
    });

  } catch (e) {
    console.error("Audio playback failed", e);
  }
};
