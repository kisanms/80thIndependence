import { useEffect, useState } from 'react';

interface LanternMessage {
  id: string;
  name: string;
  message: string;
  color: string;
  left: number;
}

export default function TributeWallSection() {
  const [diyasCount, setDiyasCount] = useState(194780);
  const [userLit, setUserLit] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [lanterns, setLanterns] = useState<LanternMessage[]>([
    { id: '1', name: 'Aarav (Delhi)', message: 'Thank you freedom fighters for our beautiful nation! Jai Hind 🇮🇳', color: '#FF9933', left: 15 },
    { id: '2', name: 'Ananya (Bengaluru)', message: 'Proud of India’s space & tech achievements. Vande Mataram!', color: '#FFFFFF', left: 45 },
    { id: '3', name: 'Karthik (Chennai)', message: 'Salute to the brave Armed Forces guarding our borders 🪖', color: '#138808', left: 75 }
  ]);

  useEffect(() => {
    const savedCount = localStorage.getItem('india80_diyas');
    if (savedCount) {
      setDiyasCount(parseInt(savedCount, 10));
    }
  }, []);

  const handleLightDiya = () => {
    const nextCount = diyasCount + 1;
    setDiyasCount(nextCount);
    setUserLit(true);
    localStorage.setItem('india80_diyas', nextCount.toString());
  };

  const handleAddLantern = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const colors = ['#FF9933', '#FFFFFF', '#138808', '#FFD700'];
    const newLantern: LanternMessage = {
      id: Date.now().toString(),
      name: name.trim(),
      message: message.trim(),
      color: colors[Math.floor(Math.random() * colors.length)],
      left: Math.floor(Math.random() * 80) + 10
    };

    setLanterns(prev => [newLantern, ...prev]);
    setName('');
    setMessage('');
  };

  return (
    <section id="tribute" className="py-24 px-4 bg-slate-950 text-white relative overflow-hidden">
      {/* Animated Floating Lanterns Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {lanterns.map((l) => (
          <div
            key={l.id}
            className="absolute p-4 rounded-2xl bg-slate-900/90 border border-slate-700 shadow-2xl backdrop-blur-md max-w-xs text-xs"
            style={{
              left: `${l.left}%`,
              animation: `lantern-rise 16s ease-in-out infinite`,
              borderColor: l.color
            }}
          >
            <span className="font-bold block text-amber-400 mb-1">{l.name}</span>
            <p className="text-slate-200">{l.message}</p>
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        {/* Section Header */}
        <span className="text-xs font-mono tracking-widest text-amber-400 uppercase bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
          Interactive Memorial
        </span>
        <h2 className="text-3xl sm:text-5xl font-black mt-3 mb-4 text-slate-100">
          Tribute Wall & Digital Diya
        </h2>
        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-12">
          Light a candle of honor for our freedom fighters and release your patriotic message into the sky.
        </p>

        {/* Digital Diya Counter Box */}
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl mb-12 backdrop-blur-md">
          <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center rounded-full bg-amber-500/10 border border-amber-500/40 relative">
            <span className="text-6xl animate-diya">🕯️</span>
          </div>

          <span className="text-4xl sm:text-6xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200 block mb-2">
            {diyasCount.toLocaleString()}
          </span>
          <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-6">
            Total Diyas Lit Globally
          </span>

          <button
            onClick={handleLightDiya}
            disabled={userLit}
            className={`px-8 py-4 rounded-full font-bold text-base shadow-xl transition-all duration-300 cursor-pointer ${
              userLit
                ? 'bg-emerald-600 text-white cursor-default'
                : 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:scale-105 active:scale-95 shadow-amber-500/20'
            }`}
          >
            {userLit ? '✨ Diya Lit with Honor!' : '🪔 Light a Diya for Freedom'}
          </button>
        </div>

        {/* Floating Lantern Submission Form */}
        <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 text-left max-w-2xl mx-auto backdrop-blur-md">
          <h3 className="text-xl font-bold text-slate-100 mb-2 text-center">
            Release a Tricolor Freedom Lantern
          </h3>
          <p className="text-xs text-slate-400 mb-6 text-center">
            Your name and message will float up into the national sky wall.
          </p>

          <form onSubmit={handleAddLantern} className="space-y-4">
            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">Your Name & City</label>
              <input
                type="text"
                placeholder="e.g. Vikram (Jaipur)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">Tribute / Thank You Message</label>
              <textarea
                rows={3}
                placeholder="Write a message honoring our freedom struggle..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm hover:bg-amber-400 transition-colors cursor-pointer"
            >
              🚀 Launch Tricolor Lantern
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
