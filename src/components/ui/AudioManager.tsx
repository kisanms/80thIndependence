import { useEffect, useRef, useState } from 'react';
import { Howl } from 'howler';

interface AudioManagerProps {
  src?: string;
  // Parent passes a ref; we set its .current to our startAudio function
  // so the parent can call it inside a user-gesture handler
  playRef?: React.MutableRefObject<(() => void) | null>;
}

export default function AudioManager({
  src = '/Vande%20Mataram%20Instrumental.mp3',
  playRef,
}: AudioManagerProps) {
  const howlRef = useRef<Howl | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // ── Web Audio synth fallback (triangle-wave Vande Mataram scale) ──────────
  const audioCtxRef = useRef<AudioContext | null>(null);
  const playSynth = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const notes = [
        { f: 329.63, d: 0.6 }, { f: 392.00, d: 0.6 }, { f: 440.00, d: 0.9 },
        { f: 392.00, d: 0.6 }, { f: 329.63, d: 0.6 }, { f: 293.66, d: 1.1 },
        { f: 329.63, d: 0.7 }, { f: 392.00, d: 0.7 }, { f: 440.00, d: 1.4 },
      ];
      let t = ctx.currentTime;
      notes.forEach(({ f, d }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.09, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + d);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + d);
        t += d * 0.8;
      });
    } catch { /* ignore */ }
  };

  // ── Core play / stop ──────────────────────────────────────────────────────
  const startAudio = () => {
    const h = howlRef.current;
    if (h) {
      // Howl play() is synchronous inside a user-gesture call stack
      try { h.play(); } catch { playSynth(); }
    } else {
      playSynth();
    }
    setIsPlaying(true);
  };

  const stopAudio = () => {
    howlRef.current?.pause();
    audioCtxRef.current?.suspend();
    setIsPlaying(false);
  };

  // ── Expose startAudio via ref so App.jsx can call it from click handler ───
  useEffect(() => {
    if (playRef) {
      playRef.current = startAudio;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);           // register once on mount; no autoplay here

  // ── Init Howl (no autoplay) ────────────────────────────────────────────────
  useEffect(() => {
    const h = new Howl({
      src: [src],
      volume: 0.4,
      loop: true,
      html5: true,   // streaming — won't block on decode
    });
    howlRef.current = h;
    // If the parent already called startAudio before Howl loaded, play now
    if (isPlaying) h.play();

    return () => { h.unload(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  const toggleSound = () => {
    isPlaying ? stopAudio() : startAudio();
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        onClick={toggleSound}
        className={`px-4 py-3 sm:px-5 rounded-full border shadow-2xl backdrop-blur-md transition-all duration-300 cursor-pointer flex items-center gap-2 text-xs font-bold ${
          isPlaying
            ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-[0_0_25px_rgba(255,153,51,0.6)] scale-105'
            : 'bg-slate-900/90 border-slate-700 text-slate-300 hover:text-white'
        }`}
        aria-label={isPlaying ? 'Stop Vande Mataram' : 'Play Vande Mataram'}
      >
        <span className="text-base sm:text-lg">{isPlaying ? '🔊' : '🔇'}</span>
        <span className="hidden sm:inline font-mono">
          {isPlaying ? 'Stop Music' : 'Play Vande Mataram'}
        </span>
      </button>
    </div>
  );
}