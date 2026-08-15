import { useEffect, useRef, useState } from 'react';

interface CounterProps {
  onComplete: () => void;
}

const YEAR_MILESTONES = [
  { val: 1,  year: '1947', label: 'Independence Dawn',         tagline: 'Freedom Awoke at Midnight' },
  { val: 4,  year: '1950', label: 'Sovereign Republic',         tagline: 'Constitution Adopted' },
  { val: 19, year: '1965', label: 'Valor & Resilience',         tagline: 'Defending the Borders' },
  { val: 25, year: '1971', label: 'Historic Victory',           tagline: 'Birth of a New Era' },
  { val: 44, year: '1991', label: 'Economic Freedom',           tagline: 'Global Market Reform' },
  { val: 51, year: '1998', label: 'Pokhran Nuclear Power',      tagline: 'Self-Reliant Deterrence' },
  { val: 61, year: '2008', label: 'Chandrayaan Moon Probe',     tagline: 'Lunar Water Discovery' },
  { val: 67, year: '2014', label: 'Digital Revolution',         tagline: 'Fintech & Aadhaar Leap' },
  { val: 73, year: '2020', label: 'Vaccine Leadership',         tagline: 'Biotech Shield for World' },
  { val: 80, year: '2026', label: '80 Years of Freedom',        tagline: 'A Global Powerhouse' },
];

export default function Counter({ onComplete }: CounterProps) {
  const [count, setCount] = useState(0);
  const [milestoneIdx, setMilestoneIdx] = useState(0);
  const [isPulse, setIsPulse] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const DURATION = 5000; // total counter duration in ms
    const startTime = performance.now();

    let lastMilestoneVal = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / DURATION);

      // Slow start, fast middle, smooth settle
      const eased =
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      const current = Math.min(80, Math.floor(1 + eased * 79));
      setCount(current);

      // Find matching milestone
      const match = [...YEAR_MILESTONES].reverse().find(m => current >= m.val);
      if (match && match.val !== lastMilestoneVal) {
        lastMilestoneVal = match.val;
        setMilestoneIdx(YEAR_MILESTONES.findIndex(m => m.val === match.val));
        setIsPulse(true);
        setTimeout(() => setIsPulse(false), 250);
      }

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setCount(80);
        // Wait a beat on 80, then call onComplete ONCE
        setTimeout(() => onCompleteRef.current(), 800);
      }
    };

    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []); // ← empty deps: runs once, never restarts

  const activeMilestone = YEAR_MILESTONES[milestoneIdx];

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white select-none overflow-hidden px-4">
      {/* Dynamic Radial Backdrop */}
      <div
        className={`absolute inset-0 transition-all duration-300 pointer-events-none ${
          isPulse
            ? 'bg-[radial-gradient(circle_at_center,rgba(255,153,51,0.40)_0%,rgba(10,14,26,0.95)_70%)]'
            : 'bg-[radial-gradient(circle_at_center,rgba(0,0,128,0.28)_0%,rgba(10,14,26,0.95)_80%)]'
        }`}
      />

      {/* Milestone Pulse Ring */}
      {isPulse && (
        <div className="absolute w-80 sm:w-[500px] h-80 sm:h-[500px] rounded-full border-4 border-amber-400/60 animate-ping pointer-events-none" />
      )}

      {/* Flashing Archival Milestone Badge */}
      <div className="relative z-10 mb-6 px-6 py-2.5 rounded-full bg-slate-900/90 border border-amber-500/50 shadow-[0_0_25px_rgba(255,153,51,0.3)] text-amber-300 font-mono text-sm sm:text-lg tracking-widest uppercase">
        {activeMilestone.year} — {activeMilestone.label}
      </div>

      {/* Giant Counter Number */}
      <div className="relative z-10 flex items-start justify-center leading-none mb-3">
        <span
          className={`text-[clamp(6rem,22vw,18rem)] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-amber-300 via-white to-emerald-400 drop-shadow-[0_15px_45px_rgba(255,153,51,0.5)] transition-transform duration-100 ${
            isPulse ? 'scale-110' : 'scale-100'
          }`}
        >
          {count}
        </span>
        <span className="text-3xl sm:text-5xl font-black text-amber-400 mt-4 ml-1 drop-shadow-md">
          th
        </span>
      </div>

      {/* Tagline */}
      <p className="relative z-10 font-bold text-base sm:text-2xl tracking-widest uppercase text-slate-200 text-center mb-10">
        {activeMilestone.tagline}
      </p>

      {/* Milestone Year Chips */}
      <div className="relative z-10 flex flex-wrap justify-center gap-2 sm:gap-3 max-w-4xl px-4">
        {YEAR_MILESTONES.map((m) => (
          <span
            key={m.val}
            className={`text-xs sm:text-sm font-mono px-3 py-1 rounded-xl transition-all duration-300 ${
              count >= m.val
                ? 'bg-amber-500 text-slate-950 font-bold scale-110 shadow-[0_0_12px_rgba(255,153,51,0.6)]'
                : 'bg-slate-900/60 text-slate-600 border border-slate-800'
            }`}
          >
            {m.year}
          </span>
        ))}
      </div>
    </div>
  );
}