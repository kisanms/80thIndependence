export default function HealthSection() {
  const LIFE_EXPECTANCY_DATA = [
    { year: '1947', age: 32, note: 'Independence Era' },
    { year: '1970', age: 47, note: 'Smallpox Campaign' },
    { year: '1990', age: 58, note: 'Polio Eradication Push' },
    { year: '2010', age: 66, note: 'NRHM & AIIMS Spurt' },
    { year: '2026', age: 72, note: 'Ayushman Bharat & Biotech' }
  ];

  return (
    <section id="health" className="py-24 px-4 bg-slate-950 text-white relative">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
            Lifespan & Well-being
          </span>
          <h2 className="text-3xl sm:text-5xl font-black mt-3 mb-4 text-slate-100">
            Medicine & Public Health
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Doubling average life expectancy through historic disease eradication and global pharmaceutical leadership.
          </p>
        </div>

        {/* Grid Stats & Life Expectancy Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Life Expectancy Bar Chart */}
          <div className="lg:col-span-6 p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
            <h3 className="text-xl font-bold text-slate-100 mb-2">
              Life Expectancy Growth (1947–2026)
            </h3>
            <p className="text-xs text-slate-400 mb-8">
              Average lifespan increased from 32 years at independence to 72+ years today.
            </p>

            <div className="space-y-6">
              {LIFE_EXPECTANCY_DATA.map((item) => (
                <div key={item.year} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300 font-bold">{item.year} — {item.note}</span>
                    <span className="text-emerald-400 font-bold">{item.age} Years</span>
                  </div>
                  <div className="h-3 w-full bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-600 to-teal-400 rounded-full transition-all duration-1000"
                      style={{ width: `${(item.age / 80) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Milestones Grid */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-2xl shrink-0">
                💉
              </div>
              <div>
                <h4 className="font-bold text-slate-100 text-base">Disease Eradication</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Successful elimination of Smallpox (1977) and Polio (WHO certification 2014) through nationwide mass vaccination drives.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-2xl shrink-0">
                🧬
              </div>
              <div>
                <h4 className="font-bold text-slate-100 text-base">Made-in-India Vaccines</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Delivered over 2.2 Billion indigeneously manufactured COVID-19 vaccine doses (Covaxin & Covishield) and exported to 100+ countries.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-2xl shrink-0">
                🏥
              </div>
              <div>
                <h4 className="font-bold text-slate-100 text-base">Ayushman Bharat & AIIMS Expansion</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  World’s largest healthcare insurance scheme covering 500M+ citizens, alongside expansion from 1 AIIMS (1956) to 23+ premier medical institutes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
