import HeroCanvas from '../canvas/HeroCanvas';
import CountdownTicker from '../ui/CountdownTicker';

interface HeroSectionProps {
  onExploreQuiz: () => void;
}

export default function HeroSection({ onExploreQuiz }: HeroSectionProps) {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-between pt-24 pb-12 px-4 select-none overflow-hidden">
      {/* 3D Parallax Background */}
      <HeroCanvas />

      {/* Top Banner Ticker */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-3 rounded-2xl bg-slate-900/80 border border-slate-700/80 shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-3 text-amber-400 font-semibold text-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          <span>80th Independence Day Celebration</span>
        </div>
        <div className="text-xs sm:text-sm font-mono text-slate-300">
          <CountdownTicker />
        </div>
      </div>

      {/* Main Center Overlay */}
      <div className="relative z-10 text-center max-w-4xl mx-auto my-auto py-12 px-6 rounded-3xl bg-slate-950/70 border border-slate-800/80 backdrop-blur-lg shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
        {/* Subtitle Badge */}
        <div className="inline-block mb-4 px-4 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs sm:text-sm font-mono tracking-widest uppercase">
          15 August 1947 – 15 August 2026
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight mb-6 leading-none">
          <span className="block text-slate-100">INDIA @80</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF9933] via-white to-[#138808] drop-shadow-md">
            A Tribute in Motion
          </span>
        </h1>

        <p className="text-base sm:text-xl font-light text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
          From the dawn of freedom in 1947 to a global powerhouse in 2026 — an epic 80-year journey of courage, innovation, unity, and sacrifice.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#timeline"
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-sm sm:text-base shadow-lg hover:shadow-amber-500/30 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Explore 80-Year Journey ↓
          </a>
          <button
            onClick={onExploreQuiz}
            className="px-6 py-3.5 rounded-full bg-slate-800/90 hover:bg-slate-700 text-amber-300 border border-amber-500/40 font-semibold text-sm sm:text-base shadow-md hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2"
          >
            <span>🎮 Mini Quiz</span>
          </button>
        </div>
      </div>

      {/* Scroll Down Ashoka Chakra Prompt */}
      <a
        href="#timeline"
        className="relative z-10 flex flex-col items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors cursor-pointer group"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll to Discover</span>
        <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center group-hover:rotate-180 transition-transform duration-700">
          <span className="text-xs">↓</span>
        </div>
      </a>
    </section>
  );
}
