export default function VoicesSection() {
  const QUOTES = [
    { text: "Where the mind is without fear and the head is held high... into that heaven of freedom, my Father, let my country awake.", author: "Rabindranath Tagore" },
    { text: "At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom.", author: "Jawaharlal Nehru" },
    { text: "Give me blood, and I shall give you freedom!", author: "Netaji Subhas Chandra Bose" },
    { text: "Dream is not that which you see while sleeping, it is something that does not let you sleep.", author: "Dr. A.P.J. Abdul Kalam" },
    { text: "A country’s greatness lies in its undying ideals of love and sacrifice that inspire the mothers of the race.", author: "Sarojini Naidu" },
    { text: "Freedom is never dear at any price. It is the breath of life. What would a man not pay for living?", author: "Mahatma Gandhi" }
  ];

  return (
    <section id="voices" className="py-20 bg-slate-900 text-white overflow-hidden relative">
      <div className="text-center mb-8 px-4">
        <span className="text-xs font-mono tracking-widest text-amber-400 uppercase bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
          Wisdom of the Visionaries
        </span>
        <h2 className="text-2xl sm:text-4xl font-black mt-2 text-slate-100">
          Voices of India
        </h2>
      </div>

      {/* Marquee Banner */}
      <div className="flex gap-6 animate-spin-slow hover:[animation-play-state:paused] whitespace-nowrap">
        {QUOTES.concat(QUOTES).map((q, idx) => (
          <div
            key={idx}
            className="inline-block p-6 rounded-2xl bg-slate-950 border border-slate-800 shadow-lg min-w-[320px] sm:min-w-[420px] shrink-0"
          >
            <p className="text-amber-200/90 italic text-sm sm:text-base whitespace-normal mb-3">
              "{q.text}"
            </p>
            <span className="text-xs font-mono font-bold text-amber-400 block uppercase tracking-wider">
              — {q.author}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
