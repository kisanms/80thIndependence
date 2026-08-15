import { useState } from 'react';

export default function ProgressSection() {
  const [tab, setTab] = useState<'pros' | 'challenges'>('pros');

  const PROS = [
    { title: 'Literacy Surge', metric: '12% in 1947 ➔ 78%+ Today', desc: 'Universal primary education access and higher education expansion across all states.' },
    { title: 'Economic Expansion', metric: '3rd Largest Economy (PPP)', desc: 'Transitioned from agrarian dependency to global tech, services, and manufacturing powerhouse.' },
    { title: 'Democracy & Stability', metric: 'World’s Largest Democracy', desc: '80 years of uninterrupted constitutional governance and peaceful electoral transitions.' },
    { title: 'Poverty Reduction', metric: '400M+ Lifted Out of Poverty', desc: 'Historic drop in extreme poverty over past three decades via direct benefit transfers.' },
    { title: 'Global Pharma Hub', metric: '60% Global Vaccine Supply', desc: 'Supplying affordable generic medicines and lifesaving vaccines to over 150 nations.' }
  ];

  const CHALLENGES = [
    { title: 'Income Inequality', metric: 'Wealth Gap Concerns', desc: 'Addressing disparity in wealth distribution between urban tech centers and rural sectors.' },
    { title: 'Employment & Youth Skill', metric: 'Job Creation Imperative', desc: 'Upskilling 600M+ youth population to meet AI and modern industrial demands.' },
    { title: 'Environmental Pressures', metric: 'Climate & Air Quality', desc: 'Balancing rapid industrial expansion with net-zero 2070 climate goals and clean air drives.' },
    { title: 'Regional Disparities', metric: 'Infra & Human Capital Gaps', desc: 'Bridging economic development pace across southern/western and eastern hinterland regions.' }
  ];

  return (
    <section id="progress" className="py-24 px-4 bg-slate-950 text-white relative">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-widest text-amber-400 uppercase bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
            1947 – 2026 Perspective
          </span>
          <h2 className="text-3xl sm:text-5xl font-black mt-3 mb-4 text-slate-100">
            80 Years: Progress & The Journey Ahead
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            A balanced reflection on monumental national achievements and ongoing socioeconomic goals.
          </p>

          {/* Tab Switcher */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => setTab('pros')}
              className={`px-6 py-3 rounded-2xl text-sm font-bold transition-all duration-300 cursor-pointer ${
                tab === 'pros'
                  ? 'bg-emerald-500 text-slate-950 shadow-lg scale-105'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              🌟 Monumental Strides (Pros)
            </button>
            <button
              onClick={() => setTab('challenges')}
              className={`px-6 py-3 rounded-2xl text-sm font-bold transition-all duration-300 cursor-pointer ${
                tab === 'challenges'
                  ? 'bg-amber-500 text-slate-950 shadow-lg scale-105'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              🌱 The Journey Ahead (Challenges)
            </button>
          </div>
        </div>

        {/* Content Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(tab === 'pros' ? PROS : CHALLENGES).map((item, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl bg-slate-900 border transition-all duration-300 hover:scale-[1.02] ${
                tab === 'pros' ? 'border-emerald-500/30 hover:border-emerald-500' : 'border-amber-500/30 hover:border-amber-500'
              }`}
            >
              <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${
                tab === 'pros' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
              }`}>
                {item.metric}
              </span>

              <h3 className="text-xl font-bold text-slate-100 mt-4 mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
