import { useEffect, useState } from 'react';

interface NavbarProps {
  isDusk: boolean;
  onToggleDusk: () => void;
  isHighContrast: boolean;
  onToggleHighContrast: () => void;
}

export default function Navbar({ isDusk, onToggleDusk, isHighContrast, onToggleHighContrast }: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 360 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-slate-950/80 border-b border-slate-800/80 backdrop-blur-md px-4 py-3 select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo & Spinning Chakra Scroll Indicator */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8 flex items-center justify-center">
            {/* Spinning Ashoka Chakra wheel proportional to scroll */}
            <svg
              className="w-8 h-8 text-amber-500 transition-transform duration-100 ease-out"
              style={{ transform: `rotate(${scrollProgress}deg)` }}
              viewBox="0 0 100 100"
            >
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="6" />
              <circle cx="50" cy="50" r="6" fill="currentColor" />
              {Array.from({ length: 24 }).map((_, i) => (
                <line
                  key={i}
                  x1="50"
                  y1="50"
                  x2={50 + 45 * Math.cos((i * 15 * Math.PI) / 180)}
                  y2={50 + 45 * Math.sin((i * 15 * Math.PI) / 180)}
                  stroke="currentColor"
                  strokeWidth="3"
                />
              ))}
            </svg>
          </div>
          <div>
            <span className="font-black tracking-wider text-sm sm:text-base text-slate-100 group-hover:text-amber-400 transition-colors">
              INDIA @80
            </span>
            <span className="hidden sm:block text-[10px] font-mono text-slate-400">
              1947 – 2026 Tribute
            </span>
          </div>
        </a>

        {/* Desktop Quick Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-slate-300">
          <a href="#timeline" className="hover:text-amber-400 transition-colors">Timeline</a>
          <a href="#fighters" className="hover:text-amber-400 transition-colors">Freedom Fighters</a>
          <a href="#armedforces" className="hover:text-amber-400 transition-colors">Armed Forces</a>
          <a href="#sciencetech" className="hover:text-amber-400 transition-colors">Science & Tech</a>
          <a href="#health" className="hover:text-amber-400 transition-colors">Health</a>
          <a href="#unitymap" className="hover:text-amber-400 transition-colors">Unity Map</a>
          <a href="#progress" className="hover:text-amber-400 transition-colors">Progress</a>
          <a href="#tribute" className="hover:text-amber-400 transition-colors">Tribute Wall</a>
          <a href="#quiz" className="hover:text-amber-400 transition-colors">Quiz</a>
        </nav>

        {/* Feature Toggles (Day/Dusk & High Contrast) */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle Button */}
          <button
            onClick={onToggleDusk}
            title={isDusk ? 'Switch to Freedom Dawn (Light)' : 'Switch to Reflection Dusk (Dark)'}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-amber-300 hover:bg-slate-800 text-xs font-mono transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span>{isDusk ? '🌙 Reflection Dusk' : '🌅 Freedom Dawn'}</span>
          </button>

          {/* Accessibility Mode Toggle */}
          <button
            onClick={onToggleHighContrast}
            title="Toggle WCAG High Contrast Mode"
            className={`p-2 rounded-xl border text-xs font-mono transition-colors cursor-pointer ${
              isHighContrast ? 'bg-amber-500 text-slate-950 font-bold border-amber-400' : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-slate-200'
            }`}
          >
            ♿ High Contrast
          </button>
        </div>
      </div>
    </header>
  );
}
