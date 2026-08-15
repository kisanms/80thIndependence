import { useState } from 'react';

interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  summary: string;
  quote: string;
  author: string;
  category: 'revolt' | 'political' | 'satyagraha' | 'ina' | 'freedom';
  icon: string;
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: "1857",
    title: "First War of Independence",
    subtitle: "The Sepoy Mutiny & Regional Uprisings",
    summary: "Soldiers and rulers across India united in an unprecedented uprising against British East India Company rule, sparking the spirit of national liberation.",
    quote: "We will fight to the last drop of blood for our land's honor.",
    author: "Rani Lakshmibai of Jhansi",
    category: "revolt",
    icon: "⚔️"
  },
  {
    year: "1885",
    title: "Indian National Congress Formed",
    subtitle: "Birth of Organized Political Struggle",
    summary: "72 delegates met in Bombay to form a unified national platform demanding civic rights, self-governance, and legislative representation.",
    quote: "India is one nation, bound by shared destiny.",
    author: "W.C. Bonnerjee",
    category: "political",
    icon: "🏛️"
  },
  {
    year: "1905",
    title: "Partition of Bengal & Swadeshi",
    subtitle: "Mass Boycott & National Pride",
    summary: "British attempt to divide Bengal fueled nationwide protests, leading to the Swadeshi movement, boycott of foreign goods, and patriotic songs.",
    quote: "Vande Mataram became the battle cry of millions.",
    author: "Rabindranath Tagore",
    category: "revolt",
    icon: "🔥"
  },
  {
    year: "1915",
    title: "Mahatma Gandhi's Return",
    subtitle: "Arrival of Ahimsa & Satyagraha",
    summary: "Returning from South Africa, Mahatma Gandhi transformed the freedom movement into a non-violent mass struggle starting at Champaran and Kheda.",
    quote: "Non-violence is the greatest force at the disposal of mankind.",
    author: "Mahatma Gandhi",
    category: "satyagraha",
    icon: "🕊️"
  },
  {
    year: "1919",
    title: "Jallianwala Bagh Massacre",
    subtitle: "Tragic Turning Point in Amritsar",
    summary: "Hundreds of peaceful demonstrators were fired upon by General Dyer. The atrocity ignited fierce resistance and renunciation of British titles.",
    quote: "This ground will forever remind us of ultimate sacrifice.",
    author: "Rabindranath Tagore",
    category: "revolt",
    icon: "🌹"
  },
  {
    year: "1930",
    title: "Dandi Salt March",
    subtitle: "Civil Disobedience Movement",
    summary: "Gandhi walked 240 miles to Dandi to break the British salt monopoly, symbolizing defiance against unjust colonial taxation.",
    quote: "With this salt, I am shaking the foundations of the British Empire.",
    author: "Mahatma Gandhi",
    category: "satyagraha",
    icon: "🧂"
  },
  {
    year: "1942",
    title: "Quit India Movement",
    subtitle: "Do or Die Call to the Nation",
    summary: "The All India Congress Committee launched the 'Bharat Chhodo' movement, triggering universal civil disobedience across towns and villages.",
    quote: "Here is a mantra, a short one, that I give you: 'Do or Die'.",
    author: "Mahatma Gandhi",
    category: "political",
    icon: "📢"
  },
  {
    year: "1943",
    title: "Azad Hind Fauj (INA)",
    subtitle: "Netaji's Armed March to Liberation",
    summary: "Subhas Chandra Bose formed the Provisional Government of Azad Hind and raised the INA to liberate India through armed struggle.",
    quote: "Give me blood, and I shall give you freedom!",
    author: "Netaji Subhas Chandra Bose",
    category: "ina",
    icon: "🪖"
  },
  {
    year: "1947",
    title: "Tryst with Destiny",
    subtitle: "Midnight Independence",
    summary: "On August 15, 1947, India awoke to freedom after 190 years of British rule, establishing the world's largest sovereign democracy.",
    quote: "At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom.",
    author: "Jawaharlal Nehru",
    category: "freedom",
    icon: "🇮🇳"
  }
];

export default function TimelineSection() {
  const [activeEvent, setActiveEvent] = useState<TimelineEvent>(TIMELINE_EVENTS[8]);
  const [filter, setFilter] = useState<string>('all');

  const filteredEvents = filter === 'all'
    ? TIMELINE_EVENTS
    : TIMELINE_EVENTS.filter(e => e.category === filter);

  return (
    <section id="timeline" className="py-24 px-4 bg-slate-950 text-white relative">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,153,51,0.05),transparent_60%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-widest text-amber-400 uppercase bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
            1857 – 1947
          </span>
          <h2 className="text-3xl sm:text-5xl font-black mt-3 mb-4 text-slate-100">
            Timeline of Freedom
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Nine monumental milestones that paved the path from colonial subjection to sovereign independence.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {[
              { id: 'all', label: 'All Milestones' },
              { id: 'revolt', label: 'Uprisings & Protests' },
              { id: 'satyagraha', label: 'Satyagraha' },
              { id: 'political', label: 'Political Movements' },
              { id: 'ina', label: 'Armed Struggle' },
              { id: 'freedom', label: 'Independence' }
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  filter === f.id
                    ? 'bg-amber-500 text-slate-950 shadow-md scale-105'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Horizontal/Vertical Scrollable Node List */}
          <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {filteredEvents.map((evt) => {
              const isSelected = activeEvent.year === evt.year;
              return (
                <div
                  key={evt.year}
                  onClick={() => setActiveEvent(evt)}
                  className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center gap-4 ${
                    isSelected
                      ? 'bg-slate-900 border-amber-500/80 shadow-[0_0_20px_rgba(255,153,51,0.2)] translate-x-2'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/40'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 ${
                    isSelected ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {evt.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-amber-400">{evt.year}</span>
                      <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">{evt.category}</span>
                    </div>
                    <h3 className="font-bold text-slate-200 text-sm sm:text-base">{evt.title}</h3>
                    <p className="text-xs text-slate-400 line-clamp-1">{evt.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed Event Feature Card */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-slate-900/90 border border-slate-700/80 shadow-2xl relative overflow-hidden backdrop-blur-md">
              {/* Top Accent Gradient */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />

              <div className="flex items-center justify-between mb-6">
                <span className="text-5xl font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">
                  {activeEvent.year}
                </span>
                <span className="text-3xl">{activeEvent.icon}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-slate-100 mb-2">
                {activeEvent.title}
              </h3>
              <p className="text-amber-400 text-sm font-semibold mb-6">
                {activeEvent.subtitle}
              </p>

              <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 mb-6">
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  {activeEvent.summary}
                </p>
              </div>

              {/* Quote Box */}
              <div className="p-5 rounded-2xl bg-amber-500/10 border-l-4 border-amber-500 italic text-amber-200/90 text-sm sm:text-base">
                "{activeEvent.quote}"
                <span className="block not-italic font-semibold text-xs text-amber-400 mt-2 tracking-wide uppercase">
                  — {activeEvent.author}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
