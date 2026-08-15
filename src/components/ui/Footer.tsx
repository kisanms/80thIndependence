import CountdownTicker from './CountdownTicker';

export default function Footer() {
  const handleShare = (platform: string) => {
    const text = encodeURIComponent("Celebrate 80 Years of Independence with 'India @80: A Tribute in Motion'! 🇮🇳 #IndiaAt80 #IndependenceDay2026");
    const url = encodeURIComponent(window.location.href);

    if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
    } else if (platform === 'whatsapp') {
      window.open(`https://api.whatsapp.com/send?text=${text}%20${url}`, '_blank');
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
    }
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800/80 py-16 px-4 relative z-10 select-none">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Ashoka Pillar Lion Capital Emblem Symbol */}
        <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-3xl mb-6 shadow-lg">
          🏛️
        </div>

        {/* Jai Hind Sign-off */}
        <h3 className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF9933] via-white to-[#138808] mb-2 tracking-wide">
          JAI HIND! 🇮🇳
        </h3>
        <p className="text-slate-400 text-sm max-w-lg mb-8">
          Satyameva Jayate — Truth Alone Triumphs. Dedicated to the nation on its 80th Independence Anniversary.
        </p>

        {/* Live Countdown Ticker */}
        <div className="mb-8 px-6 py-2 rounded-full bg-slate-900 border border-slate-800 text-amber-400 font-mono text-xs sm:text-sm">
          <CountdownTicker />
        </div>

        {/* Social Share Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <button
            onClick={() => handleShare('twitter')}
            className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
          >
            Share on X (Twitter)
          </button>
          <button
            onClick={() => handleShare('whatsapp')}
            className="px-5 py-2.5 rounded-full bg-emerald-950 hover:bg-emerald-900 border border-emerald-700 text-emerald-300 text-xs font-semibold transition-colors cursor-pointer"
          >
            Share on WhatsApp
          </button>
          <button
            onClick={() => handleShare('facebook')}
            className="px-5 py-2.5 rounded-full bg-blue-950 hover:bg-blue-900 border border-blue-700 text-blue-300 text-xs font-semibold transition-colors cursor-pointer"
          >
            Share on Facebook
          </button>
        </div>

        {/* Credits & WCAG AA Info */}
        <div className="pt-8 border-t border-slate-900 w-full flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 India @80 Tribute Committee. Built with React + Three.js + GSAP.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>WCAG AA Accessible & Mobile-First</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
