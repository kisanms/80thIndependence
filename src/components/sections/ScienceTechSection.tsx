const SCIENCE_MILESTONES = [
  {
    year: '1975',
    title: 'Aryabhata Satellite',
    desc: 'India’s first unmanned satellite launched into space, establishing ISRO as a space-faring pioneer.',
    icon: '🛰️',
    tag: 'Space'
  },
  {
    year: '1983',
    title: 'INSAT & Telecom Boom',
    desc: 'Commissioning of indigenous multi-purpose communication and meteorological satellites.',
    icon: '📡',
    tag: 'Telecom'
  },
  {
    year: '2008',
    title: 'Chandrayaan-1',
    desc: 'First lunar probe confirmed presence of water molecules on the Moon, putting India in lunar history.',
    icon: '🌕',
    tag: 'Space'
  },
  {
    year: '2013',
    title: 'Mangalyaan (Mars Orbiter)',
    desc: 'ISRO became the 1st space agency to reach Martian orbit on its maiden attempt, at a fraction of NASA costs.',
    icon: '🚀',
    tag: 'Space'
  },
  {
    year: '2016',
    title: 'UPI & Digital India',
    desc: 'Unified Payments Interface launched, scaling to 13+ Billion monthly instant transactions worldwide.',
    icon: '💳',
    tag: 'Fintech'
  },
  {
    year: '2023',
    title: 'Chandrayaan-3 Moon Landing',
    desc: 'India became the 1st nation on Earth to soft-land near the lunar South Pole with Vikram lander.',
    icon: '🇮🇳',
    tag: 'Space'
  },
  {
    year: '2026',
    title: 'Gaganyaan & Semiconductor Mission',
    desc: 'Human spaceflight mission Gaganyaan coupled with commercial 2nm semiconductor fabrication foundries in Gujarat and Assam.',
    icon: '🔬',
    tag: 'Tech & Space'
  }
];

export default function ScienceTechSection() {
  return (
    <section id="sciencetech" className="py-24 px-4 bg-slate-900 text-white relative">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-widest text-amber-400 uppercase bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
            Frontiers of Innovation
          </span>
          <h2 className="text-3xl sm:text-5xl font-black mt-3 mb-4 text-slate-100">
            Science, Tech & Space Trail
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            From humble bicycle rocket deliveries in Thumba to South Pole lunar landings and global fintech leadership.
          </p>
        </div>

        {/* Ascending Rocket Trail Layout */}
        <div className="relative pl-6 md:pl-12 border-l-2 border-amber-500/40 space-y-12">
          {SCIENCE_MILESTONES.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Rocket Trail Node Dot */}
              <div className="absolute -left-[31px] md:-left-[55px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-amber-500 flex items-center justify-center group-hover:scale-125 group-hover:bg-amber-500 transition-all duration-300">
                <div className="w-2 h-2 rounded-full bg-amber-400 group-hover:bg-slate-950" />
              </div>

              {/* Milestone Card */}
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-500/60 shadow-xl transition-all duration-300 max-w-3xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-amber-400 font-bold text-lg">{item.year}</span>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                    {item.tag}
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{item.icon}</span>
                  <h3 className="text-xl font-bold text-slate-100">{item.title}</h3>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
