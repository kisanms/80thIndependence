import { useState } from 'react';

interface StateDetail {
  id: string;
  name: string;
  hero: string;
  language: string;
  festival: string;
  cuisine: string;
  fact: string;
}

const STATES_DATA: StateDetail[] = [
  { id: 'PB', name: 'Punjab', hero: 'Shaheed Bhagat Singh', language: 'Punjabi', festival: 'Vaisakhi', cuisine: 'Makki di Roti & Sarson sa Saag', fact: 'Land of Five Rivers & golden wheat fields.' },
  { id: 'MH', name: 'Maharashtra', hero: 'Chhatrapati Shivaji & Dr. B.R. Ambedkar', language: 'Marathi', festival: 'Ganesh Chaturthi', cuisine: 'Puran Poli & Misal Pav', fact: 'Financial capital of India & birthplace of Indian Cinema.' },
  { id: 'TN', name: 'Tamil Nadu', hero: 'V.O. Chidambaram Pillai & Subramania Bharati', language: 'Tamil', festival: 'Pongal', cuisine: 'Dosa, Idli & Sambar', fact: 'Home to ancient Dravidian temples and classical Bharatanatyam.' },
  { id: 'WB', name: 'West Bengal', hero: 'Netaji Subhas Chandra Bose & Tagore', language: 'Bengali', festival: 'Durga Puja', cuisine: 'Rasgulla & Machher Jhol', fact: 'Birthplace of Indian Renaissance & National Anthem.' },
  { id: 'GJ', name: 'Gujarat', hero: 'Mahatma Gandhi & Sardar Patel', language: 'Gujarati', festival: 'Navratri Garba', cuisine: 'Dhokla & Thepla', fact: 'Home to the Statue of Unity, world’s tallest statue.' },
  { id: 'KA', name: 'Karnataka', hero: 'Kittur Chennamma & Sangolli Rayanna', language: 'Kannada', festival: 'Mysuru Dasara', cuisine: 'Bisi Bele Bath & Dosa', fact: 'Silicon Valley of Asia & biotech hub of India.' },
  { id: 'UP', name: 'Uttar Pradesh', hero: 'Mangal Pandey & Chandra Shekhar Azad', language: 'Hindi / Urdu', festival: 'Kumbh Mela & Diwali', cuisine: 'Awadhi Biryani & Petha', fact: 'Heartland of Indian civilization along the sacred Ganga.' },
  { id: 'ML', name: 'Meghalaya', hero: 'U Tirot Sing Syiem', language: 'Khasi / Garo / English', festival: 'Shad Suk Mynsiem', cuisine: 'Jadoh', fact: 'Abode of clouds & home to living root bridges.' },
  { id: 'AP', name: 'Andhra Pradesh & Telangana', hero: 'Alluri Sitarama Raju & Komaram Bheem', language: 'Telugu', festival: 'Batukamma & Sankranti', cuisine: 'Hyderabadi Biryani & Gongura', fact: 'Pioneered Indian rocket launches at Sriharikota.' },
  { id: 'KL', name: 'Kerala', hero: 'Vakkom Abdul Khader & Velu Thampi Dalawa', language: 'Malayalam', festival: 'Onam', cuisine: 'Appam & Fish Curry', fact: 'God’s Own Country with 100% literacy achievements.' }
];

export default function UnityMapSection() {
  const [selectedState, setSelectedState] = useState<StateDetail>(STATES_DATA[0]);

  return (
    <section id="unitymap" className="py-24 px-4 bg-slate-900 text-white relative">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-widest text-amber-400 uppercase bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
            Many Faiths, One Flag
          </span>
          <h2 className="text-3xl sm:text-5xl font-black mt-3 mb-4 text-slate-100">
            Unity in Diversity Map
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Click on any region to discover local freedom heroes, 22 scheduled languages, and rich cultural traditions.
          </p>
        </div>

        {/* Interactive Map Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive State Chips Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3">
            {STATES_DATA.map((st) => (
              <button
                key={st.id}
                onClick={() => setSelectedState(st)}
                className={`p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                  selectedState.id === st.id
                    ? 'bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-lg scale-105'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm">{st.name}</span>
                  <span className="text-xs font-mono opacity-60">{st.id}</span>
                </div>
                <span className="text-[11px] block mt-1 opacity-80 font-normal">
                  Hero: {st.hero.split('&')[0]}
                </span>
              </button>
            ))}
          </div>

          {/* Regional Detail Card */}
          <div className="lg:col-span-6">
            <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl relative">
              <div className="inline-block px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-amber-400 text-xs font-mono mb-4">
                Region: {selectedState.name}
              </div>

              <h3 className="text-3xl font-black text-slate-100 mb-6">
                {selectedState.name}
              </h3>

              <div className="space-y-4 text-sm">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-xs font-mono text-amber-400 block mb-1">Local Freedom Fighter</span>
                  <span className="font-bold text-slate-200">{selectedState.hero}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-xs font-mono text-amber-400 block mb-1">Primary Language</span>
                    <span className="font-semibold text-slate-300">{selectedState.language}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-xs font-mono text-amber-400 block mb-1">Key Festival</span>
                    <span className="font-semibold text-slate-300">{selectedState.festival}</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-xs font-mono text-amber-400 block mb-1">Iconic Cuisine</span>
                  <span className="font-semibold text-slate-300">{selectedState.cuisine}</span>
                </div>

                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200/90 text-xs">
                  <span className="font-bold block mb-0.5">Heritage Note:</span>
                  {selectedState.fact}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
