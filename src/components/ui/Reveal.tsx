import { useEffect, useRef, useState } from 'react';

interface RevealProps {
  onEnterApp: () => void;
}

const HEADLINE_LINE1 = '80 YEARS OF';
const HEADLINE_LINE2 = 'INDEPENDENCE';

export default function Reveal({ onEnterApp }: RevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: -999, y: -999 });
  const [particles, setParticles] = useState<
    Array<{ id: number; left: number; top: number; delay: number; color: string; size: number }>
  >([]);

  useEffect(() => {
    const colors = ['#FF9933', '#FFFFFF', '#138808', '#FFD700', '#000080'];
    setParticles(
      Array.from({ length: 90 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 11 + 4,
      }))
    );
  }, []);

  // Track mouse / touch position relative to the container
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  const handleMouseLeave = () => setMousePos({ x: -999, y: -999 });

  // Calculate wave-expand scale for each letter based on cursor distance
  const getLetterStyle = (el: HTMLSpanElement | null): React.CSSProperties => {
    if (!el || mousePos.x === -999) return {};
    const rect = el.getBoundingClientRect();
    const containerRect = containerRef.current?.getBoundingClientRect();
    if (!containerRect) return {};
    const lx = rect.left + rect.width / 2 - containerRect.left;
    const ly = rect.top + rect.height / 2 - containerRect.top;
    const dist = Math.sqrt((mousePos.x - lx) ** 2 + (mousePos.y - ly) ** 2);
    const maxDist = 220;
    const strength = Math.max(0, 1 - dist / maxDist);
    const scale = 1 + strength * 0.65;
    const lift = -strength * 22;
    return {
      transform: `scale(${scale}) translateY(${lift}px)`,
      textShadow: strength > 0.1
        ? `0 0 ${Math.floor(strength * 40)}px rgba(255,153,51,${strength * 0.9}), 0 0 ${Math.floor(strength * 80)}px rgba(19,136,8,${strength * 0.6})`
        : undefined,
      color: strength > 0.05
        ? `hsl(${30 + strength * 120}, 100%, ${60 + strength * 20}%)`
        : undefined,
      zIndex: Math.round(strength * 10),
      transition: 'transform 0.12s ease-out, text-shadow 0.12s ease-out, color 0.12s ease-out',
    };
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white select-none overflow-hidden cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onEnterApp}
    >
      {/* Explosive Tricolor Flash Backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,153,51,0.30)_0%,rgba(19,136,8,0.20)_40%,rgba(10,14,26,0.98)_80%)] pointer-events-none animate-pulse" />

      {/* Floating Fireworks Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full opacity-80"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              animation: `confetti-fall ${2.5 + Math.random() * 2}s ease-out ${p.delay}s infinite`,
              boxShadow: `0 0 8px ${p.color}`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl w-full px-4 pointer-events-none">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/20 border border-amber-500/50 text-amber-300 text-xs sm:text-sm font-extrabold tracking-widest uppercase mb-8 shadow-[0_0_15px_rgba(255,153,51,0.4)]">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          NATIONAL PATRIOTIC EXPERIENCE
        </div>

        {/* Line 1: "80 YEARS OF" — wave letters */}
        <div className="flex flex-wrap justify-center gap-[0.05em] mb-1">
          {HEADLINE_LINE1.split('').map((ch, i) => (
            <WaveLetter
              key={`l1-${i}`}
              ch={ch}
              mousePos={mousePos}
              containerRef={containerRef}
              className="text-[clamp(2.2rem,8vw,6.5rem)] font-black tracking-tight text-slate-100"
            />
          ))}
        </div>

        {/* Line 2: "INDEPENDENCE" — tricolor wave letters */}
        <div className="flex flex-wrap justify-center gap-[0.02em] mb-8">
          {HEADLINE_LINE2.split('').map((ch, i) => {
            const pct = i / (HEADLINE_LINE2.length - 1);
            const color =
              pct < 0.33
                ? '#FF9933'
                : pct < 0.66
                ? '#FFFFFF'
                : '#138808';
            return (
              <WaveLetter
                key={`l2-${i}`}
                ch={ch}
                mousePos={mousePos}
                containerRef={containerRef}
                baseColor={color}
                className="text-[clamp(2.4rem,9vw,7.5rem)] font-black tracking-tight"
              />
            );
          })}
        </div>

        {/* Subtitle */}
        <p className="text-lg sm:text-2xl font-light text-slate-200 mb-2 tracking-wide">
          A Tribute in Motion
        </p>
        <p className="text-xs sm:text-sm font-mono text-amber-400/90 mb-12 tracking-[0.2em]">
          15 AUGUST 1947 – 15 AUGUST 2026
        </p>

        {/* Click Anywhere Hint */}
        <div className="flex flex-col items-center gap-2 opacity-70 animate-pulse">
          <p className="text-xs sm:text-sm font-mono tracking-widest text-slate-300 uppercase">
            Click anywhere to enter
          </p>
          <div className="w-8 h-8 rounded-full border-2 border-slate-400 flex items-center justify-center text-xs">
            ↓
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Wave Letter Component ──────────────────────────────────────────
interface WaveLetterProps {
  ch: string;
  mousePos: { x: number; y: number };
  containerRef: React.RefObject<HTMLDivElement | null>;
  baseColor?: string;
  className?: string;
}

function WaveLetter({ ch, mousePos, containerRef, baseColor, className = '' }: WaveLetterProps) {
  const spanRef = useRef<HTMLSpanElement>(null);

  let dynamicStyle: React.CSSProperties = {
    display: 'inline-block',
    color: baseColor,
    transition: 'transform 0.12s cubic-bezier(0.34,1.56,0.64,1), text-shadow 0.12s ease-out, color 0.12s ease-out',
  };

  if (spanRef.current && mousePos.x !== -999 && containerRef.current) {
    const rect = spanRef.current.getBoundingClientRect();
    const cRect = containerRef.current.getBoundingClientRect();
    const lx = rect.left + rect.width / 2 - cRect.left;
    const ly = rect.top + rect.height / 2 - cRect.top;
    const dist = Math.sqrt((mousePos.x - lx) ** 2 + (mousePos.y - ly) ** 2);
    const strength = Math.max(0, 1 - dist / 240);

    if (strength > 0.01) {
      const scale = 1 + strength * 0.7;
      const lift = -strength * 28;
      dynamicStyle = {
        ...dynamicStyle,
        transform: `scale(${scale}) translateY(${lift}px)`,
        color: baseColor
          ? `hsl(${30 + strength * 120}, 100%, ${55 + strength * 25}%)`
          : `hsl(${200 + strength * 60}, 60%, ${80 + strength * 20}%)`,
        textShadow: `0 0 ${Math.floor(strength * 50)}px rgba(255,153,51,${strength}), 0 0 ${Math.floor(strength * 100)}px rgba(19,136,8,${strength * 0.7})`,
        zIndex: Math.round(strength * 20),
      };
    }
  }

  return (
    <span
      ref={spanRef}
      className={className}
      style={dynamicStyle}
    >
      {ch === ' ' ? '\u00A0' : ch}
    </span>
  );
}