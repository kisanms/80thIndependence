import { useEffect, useState } from 'react';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2800;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(onComplete, 200);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [onComplete]);

  const spokes = Array.from({ length: 24 });

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white select-none overflow-hidden px-4">
      {/* Volumetric Radial Aura Backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,128,0.4)_0%,rgba(255,153,51,0.15)_40%,rgba(10,14,26,0.98)_80%)] pointer-events-none animate-pulse" />
      
      {/* Floating Shimmer Light Rays */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,rgba(255,255,255,0.03)_50%,transparent_100%)] animate-float pointer-events-none" />

      {/* Cinematic Ashoka Chakra Spinner */}
      <div className="relative w-36 h-36 mb-10 flex items-center justify-center">
        {/* Outer Pulsing Neon Ring */}
        <div className="absolute inset-0 rounded-full border-4 border-blue-500/80 shadow-[0_0_40px_rgba(0,0,128,1)] animate-ping opacity-30" />
        <div className="absolute -inset-2 rounded-full border-2 border-amber-400/60 shadow-[0_0_20px_rgba(255,215,0,0.6)]" />
        <div className="absolute inset-2 rounded-full border-2 border-white/90" />
        
        {/* Center Hub */}
        <div className="absolute w-5 h-5 bg-blue-700 rounded-full z-10 border-2 border-white shadow-[0_0_10px_rgba(255,255,255,0.9)]" />
        
        {/* 24 Spokes */}
        <div className="absolute inset-0 animate-spin-slow">
          {spokes.map((_, i) => (
            <div
              key={i}
              className="absolute w-[2.5px] h-16 bg-blue-600 top-2 left-1/2 -translate-x-1/2 origin-bottom shadow-[0_0_8px_rgba(0,0,128,0.8)]"
              style={{ transform: `rotate(${i * 15}deg)` }}
            />
          ))}
        </div>
      </div>

      {/* Cinematic Title & Status */}
      <div className="text-center z-10 mb-8">
        <h2 className="text-2xl sm:text-3xl font-black tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-white to-emerald-400 uppercase drop-shadow-[0_0_15px_rgba(255,153,51,0.5)]">
          INDIA @80
        </h2>
        <p className="text-xs sm:text-sm font-mono tracking-[0.3em] text-slate-300 mt-2 animate-pulse uppercase">
          Awakening 80 Years of Freedom…
        </p>
      </div>

      {/* Tricolor Laser Progress Bar */}
      <div className="w-80 max-w-full h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-700/80 shadow-[0_0_20px_rgba(0,0,0,0.8)] z-10 relative">
        <div
          className="h-full bg-gradient-to-r from-[#FF9933] via-white to-[#138808] rounded-full transition-all duration-75 ease-out shadow-[0_0_15px_rgba(255,255,255,0.8)]"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <span className="mt-3 text-xs text-amber-400 font-mono tracking-widest z-10">
        {progress}%
      </span>
    </div>
  );
}