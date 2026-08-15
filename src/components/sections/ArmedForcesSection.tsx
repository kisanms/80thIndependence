import { useState } from 'react';

interface Asset {
  name: string;
  category: string;
  image: string;
}

interface Force {
  id: 'army' | 'navy' | 'airforce';
  name: string;
  motto: string;
  founded: string;
  personnel: string;
  icon: string;
  gradient: string;
  assets: Asset[];
  ops: string[];
}

const FORCES: Force[] = [
  {
    id: 'army',
    name: 'INDIAN ARMY',
    motto: 'SERVICE BEFORE SELF — सेवा परमो धर्मः',
    founded: '1895 (Modernized 1947)',
    personnel: '1.4+ Million Active Duty',
    icon: '🪖',
    gradient: 'from-amber-950 via-slate-900 to-slate-950',
    assets: [
      { name: 'ARJUN MAIN BATTLE TANK', category: 'Heavy Armor MBT', image: '/assets/defense/arjun_tank.jpg' },
      { name: 'DHANUSH HOWITZER', category: '155mm Heavy Artillery', image: '/assets/defense/dhanush_howitzer.jpg' },
      { name: 'BMP-2 INFANTRY COMBAT VEHICLE', category: 'Mechanized Infantry', image: '/assets/defense/bmp2_vehicle.jpg' }
    ],
    ops: [
      'Operation Vijay (Kargil 1999)',
      'Operation Meghdoot (Siachen 1984)',
      'Operation Cactus (Maldives 1988)'
    ]
  },
  {
    id: 'navy',
    name: 'INDIAN NAVY',
    motto: 'SAM NO VARUNAH — शं नो वरुणः',
    founded: '1950 (Predecessor 1612)',
    personnel: '67,000+ Active Personnel',
    icon: '⚓',
    gradient: 'from-blue-950 via-slate-900 to-slate-950',
    assets: [
      { name: 'INS CHENNAI (DESTROYER)', category: 'Guided Missile Destroyer', image: '/assets/defense/ins_chennai.jpg' },
      { name: 'INS KALVARI (SUBMARINE)', category: 'Scorpène Stealth Submarine', image: '/assets/defense/ins_kalvari.jpg' },
      { name: 'INS VIKRAMADITYA', category: 'Aircraft Carrier Fleet', image: '/assets/defense/ins_vikramaditya.jpg' }
    ],
    ops: [
      'Operation Trident (Karachi 1971)',
      'INS Vikrant & INS Vikramaditya Carrier Battle Groups',
      'Anti-Piracy & IOR Maritime Security'
    ]
  },
  {
    id: 'airforce',
    name: 'INDIAN AIR FORCE',
    motto: 'TOUCH THE SKY WITH GLORY — नभः स्पृशं दीप्तम्',
    founded: '1932',
    personnel: '140,000+ Active Duty',
    icon: '✈️',
    gradient: 'from-sky-950 via-slate-900 to-slate-950',
    assets: [
      { name: 'TEJAS FIGHTER JET', category: 'LCA Multirole Fighter', image: '/assets/defense/tejas_jet.jpg' },
      { name: 'C-17 GLOBEMASTER III', category: 'Strategic Heavy Airlift', image: '/assets/defense/globemaster.jpg' },
      { name: 'HAL APACHE ATTACK HELICOPTER', category: 'AH-64E Attack Helicopter', image: '/assets/defense/apache_helicopter.jpg' }
    ],
    ops: [
      'Operation Safed Sagar (Kargil 1999)',
      'Balakot Precision Air Strike (2019)',
      'Operation Rahat (Yemen Humanitarian Evacuation)'
    ]
  }
];

export default function ArmedForcesSection() {
  const [activeTab, setActiveTab] = useState<'army' | 'navy' | 'airforce'>('army');
  const activeForce = FORCES.find(f => f.id === activeTab)!;

  return (
    <section id="armedforces" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono tracking-widest text-amber-400 uppercase bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/30">
            Defenders of the Realm
          </span>
          <h2 className="text-3xl sm:text-5xl font-black mt-3 mb-4 text-slate-100">
            Armed Forces Salute
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Honoring the courage, vigilance, and defense assets guarding India's land, seas, and skies.
          </p>

          {/* Force Selector Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {FORCES.map(f => (
              <button
                key={f.id}
                onClick={() => setActiveTab(f.id)}
                className={`px-6 py-3 rounded-2xl text-xs sm:text-sm font-black tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                  activeTab === f.id
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-lg scale-105'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-100 border border-slate-800'
                }`}
              >
                <span>{f.icon}</span>
                <span>{f.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Force Banner & Assets Display */}
        <div className={`p-6 sm:p-10 rounded-3xl bg-gradient-to-br ${activeForce.gradient} border border-slate-800 shadow-2xl relative overflow-hidden backdrop-blur-md`}>
          {/* Header Bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b border-slate-800">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/80 border border-slate-700 text-amber-400 text-xs font-mono mb-2">
                Personnel: {activeForce.personnel}
              </div>
              <h3 className="text-2xl sm:text-4xl font-black text-white tracking-wide">
                {activeForce.name}
              </h3>
              <p className="text-amber-400 font-mono text-xs sm:text-sm font-semibold mt-1">
                {activeForce.motto}
              </p>
            </div>

            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-950/80 border border-slate-700 flex items-center justify-center text-3xl sm:text-4xl shrink-0 shadow-lg">
              {activeForce.icon}
            </div>
          </div>

          {/* Defense Asset Cards Grid (Matching User Uploaded Layout) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {activeForce.assets.map((asset, idx) => (
              <div
                key={idx}
                className="group rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-xl hover:border-amber-500/80 transition-all duration-300"
              >
                <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-slate-900">
                  <img
                    src={asset.image}
                    alt={asset.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                </div>
                <div className="p-4 text-center bg-slate-950">
                  <h4 className="font-black text-slate-100 text-xs sm:text-sm tracking-wider uppercase group-hover:text-amber-400 transition-colors">
                    {asset.name}
                  </h4>
                  <span className="text-[10px] font-mono text-amber-500/90 block mt-1">
                    {asset.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Strategic Operations Bar */}
          <div className="p-5 rounded-2xl bg-slate-950/90 border border-slate-800">
            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest mb-3">
              Historic Defense Operations
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {activeForce.ops.map((op, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-300 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  <span>{op}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
