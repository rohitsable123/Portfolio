import { useEffect, useRef } from 'react';
import { useWorldStore } from '../store/worldStore';

/**
 * Pure Web Audio API ambient sound synthesizer.
 * - Disabled by default (soundEnabled: false).
 * - Zero external audio dependencies (no 404s).
 * - Produces a subtle, calm architectural harmonic drone + soft navigation chime.
 */
export function useAmbientAudio() {
  const soundEnabled = useWorldStore((s) => s.soundEnabled);
  const soundVolume = useWorldStore((s) => s.soundVolume);
  const activeLocation = useWorldStore((s) => s.activeLocation);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscsRef = useRef<OscillatorNode[]>([]);

  useEffect(() => {
    if (soundEnabled) {
      if (!ctxRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;

        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.value = 0;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 340;
        filter.Q.value = 1.2;

        filter.connect(masterGain);
        masterGain.connect(ctx.destination);

        // Warm subtle fifth chord (A1, E2, B2)
        const freqs = [55, 82.41, 123.47];
        const oscs = freqs.map((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = idx === 0 ? 'sine' : 'triangle';
          osc.frequency.value = freq;
          gain.gain.value = idx === 0 ? 0.22 : idx === 1 ? 0.1 : 0.04;
          osc.connect(gain);
          gain.connect(filter);
          osc.start();
          return osc;
        });

        ctxRef.current = ctx;
        masterGainRef.current = masterGain;
        oscsRef.current = oscs;
      }

      if (ctxRef.current.state === 'suspended') {
        ctxRef.current.resume().catch(() => {});
      }

      const now = ctxRef.current.currentTime;
      masterGainRef.current?.gain.cancelScheduledValues(now);
      masterGainRef.current?.gain.linearRampToValueAtTime(
        Math.max(0, Math.min(1, soundVolume)) * 0.22,
        now + 0.8
      );
    } else if (ctxRef.current && masterGainRef.current) {
      const now = ctxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.linearRampToValueAtTime(0, now + 0.4);
    }
  }, [soundEnabled, soundVolume]);

  // Subtle navigation chime when entering a location
  useEffect(() => {
    if (!soundEnabled || !activeLocation || !ctxRef.current) return;
    const ctx = ctxRef.current;
    if (ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.18);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(soundVolume * 0.08, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.6);
  }, [activeLocation, soundEnabled, soundVolume]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      oscsRef.current.forEach((o) => {
        try {
          o.stop();
        } catch {
          // ignore
        }
      });
      ctxRef.current?.close().catch(() => {});
    };
  }, []);
}
