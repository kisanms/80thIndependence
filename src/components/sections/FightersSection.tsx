import { useState } from 'react';

export interface Fighter {
  id: string;
  name: string;
  title: string;
  region: string;
  movement: string;
  gender: 'Male' | 'Female';
  years: string;
  bio: string;
  quote: string;
  avatar: string;
  image: string;
}

const FIGHTERS: Fighter[] = [
  {
    id: 'gandhi',
    name: 'Mahatma Gandhi',
    title: 'Father of the Nation',
    region: 'GUJARAT (WEST)',
    movement: 'Satyagraha & Non-Violence',
    gender: 'Male',
    years: '1869 – 1948',
    bio: 'Pioneered non-violent civil disobedience (Satyagraha) that led India to independence and inspired civil rights movements worldwide.',
    quote: 'Be the change that you wish to see in the world.',
    avatar: '🕊️',
    image: '/assets/fighters/gandhi.jpg'
  },
  {
    id: 'bhagat',
    name: 'Shaheed Bhagat Singh',
    title: 'Revolutionary Martyr',
    region: 'PUNJAB (NORTH)',
    movement: 'Revolutionary Movement',
    gender: 'Male',
    years: '1907 – 1931',
    bio: 'Fearless revolutionary hero whose sacrifice at age 23 electrified millions of young Indians to join the struggle against colonial oppression.',
    quote: 'They may kill me, but they cannot kill my ideas.',
    avatar: '⚡',
    image: '/assets/fighters/bhagat.jpg'
  },
  {
    id: 'bose',
    name: 'Netaji Subhas Chandra Bose',
    title: 'Supreme Commander, INA',
    region: 'BENGAL (EAST)',
    movement: 'Azad Hind Fauj (Armed Struggle)',
    gender: 'Male',
    years: '1897 – 1945',
    bio: 'Formed the Azad Hind Fauj and Government of Free India to wage armed struggle against British rule from foreign soil.',
    quote: 'Give me blood, and I shall give you freedom!',
    avatar: '🪖',
    image: '/assets/fighters/bose.jpg'
  },
  {
    id: 'ranijhansi',
    name: 'Rani Lakshmibai',
    title: 'Warrior Queen of Jhansi',
    region: 'CENTRAL INDIA (MP/UP)',
    movement: '1857 Rebellion',
    gender: 'Female',
    years: '1828 – 1858',
    bio: 'Led her troops into battle against British forces during the 1857 revolt, becoming the enduring symbol of Indian womanhood and bravery.',
    quote: 'I will not surrender my Jhansi to anyone.',
    avatar: '⚔️',
    image: '/assets/fighters/ranijhansi.jpg'
  },
  {
    id: 'sarojini',
    name: 'Sarojini Naidu',
    title: 'Nightingale of India',
    region: 'HYDERABAD (SOUTH)',
    movement: 'Poet, Orator & Suffragist',
    gender: 'Female',
    years: '1879 – 1949',
    bio: 'Renowned poet and freedom fighter who became the first female President of the Indian National Congress and first female Governor.',
    quote: 'A country’s greatness lies in its undying ideals of love and sacrifice.',
    avatar: '📜',
    image: '/assets/fighters/sarojini.jpg'
  },
  {
    id: 'ambedkar',
    name: 'Dr. B.R. Ambedkar',
    title: 'Architect of the Constitution',
    region: 'MAHARASHTRA (WEST)',
    movement: 'Social Justice & Reform',
    gender: 'Male',
    years: '1891 – 1956',
    bio: 'Jurist, economist, and reformer who chaired the Drafting Committee of the Indian Constitution, guaranteeing equality and liberty for all.',
    quote: 'Cultivation of mind should be the ultimate aim of human existence.',
    avatar: '⚖️',
    image: '/assets/fighters/ambedkar.jpg'
  },
  {
    id: 'ashfaqulla',
    name: 'Ashfaqulla Khan',
    title: 'Revolutionary Martyr',
    region: 'UTTAR PRADESH (NORTH)',
    movement: 'Kakori Revolution',
    gender: 'Male',
    years: '1900 – 1927',
    bio: 'Co-founder of the Hindustan Socialist Republican Association who laid down his life alongside Ram Prasad Bismil for Hindu-Muslim unity and freedom.',
    quote: 'There is only one flame burning in my heart — the freedom of my motherland.',
    avatar: '🔥',
    image: '/assets/fighters/ashfaqulla.jpg'
  },
  {
    id: 'begumhazrat',
    name: 'Begum Hazrat Mahal',
    title: 'Queen of Awadh',
    region: 'AWADH / UP (NORTH)',
    movement: '1857 Revolt',
    gender: 'Female',
    years: '1820 – 1879',
    bio: 'Rebelled against the British East India Company after her husband was exiled, leading army forces during the Siege of Lucknow.',
    quote: 'We will fight for our independence until our final breath.',
    avatar: '👑',
    image: '/assets/fighters/begumhazrat.jpg'
  },
  {
    id: 'birsa',
    name: 'Birsa Munda',
    title: 'Dharti Aba (Father of the Earth)',
    region: 'JHARKHAND (EAST)',
    movement: 'Tribal Ulgulan Uprising',
    gender: 'Male',
    years: '1875 – 1900',
    bio: 'Tribal freedom fighter and folk hero who spearheaded the Millenarian movement against British land grabs in Chota Nagpur.',
    quote: 'Abua raj setar jana, maharani raj tundu jana (Let the kingdom of the queen end and our kingdom begin).',
    avatar: '🏹',
    image: '/assets/fighters/birsa.jpg'
  },
  {
    id: 'tirotsing',
    name: 'U Tirot Sing Syiem',
    title: 'Chief of Khasi Hills',
    region: 'MEGHALAYA (NORTH-EAST)',
    movement: 'Anglo-Khasi War',
    gender: 'Male',
    years: '1802 – 1835',
    bio: 'Khasi chief who resisted British colonial attempts to control the Khasi Hills using guerilla warfare tactics.',
    quote: 'Better die an independent chief than live as a slave king.',
    avatar: '🏔️',
    image: '/assets/fighters/tirotsing.jpg'
  },
  {
    id: 'allurisitarama',
    name: 'Alluri Sitarama Raju',
    title: 'Hero of the Jungles (Manyam Veerudu)',
    region: 'ANDHRA PRADESH (SOUTH)',
    movement: 'Rampa Rebellion',
    gender: 'Male',
    years: '1897 – 1924',
    bio: 'Led tribal insurgents in the Eastern Ghats against the British 1882 Madras Forest Act through guerilla warfare.',
    quote: 'The forests belong to those who nurture them, not those who plunder them.',
    avatar: '🌿',
    image: '/assets/fighters/allurisitarama.jpg'
  },
  {
    id: 'tantiatope',
    name: 'Tantia Tope',
    title: 'Guerilla Commander',
    region: 'CENTRAL INDIA (MP)',
    movement: '1857 Guerilla Warfare',
    gender: 'Male',
    years: '1814 – 1859',
    bio: 'Master strategist and general of the 1857 war who evaded British armies for months across the Vindhya mountains.',
    quote: 'My duty is to fight for my sovereign and nation.',
    avatar: '🛡️',
    image: '/assets/fighters/tantiatope.jpg'
  }
];

interface FightersSectionProps {
  onSelectFighter: (fighter: Fighter) => void;
}

export default function FightersSection({ onSelectFighter }: FightersSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');

  const filteredFighters = FIGHTERS.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          f.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          f.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGender = selectedGender === 'all' || f.gender === selectedGender;
    const matchesRegion = selectedRegion === 'all' || f.region.includes(selectedRegion.toUpperCase());

    return matchesSearch && matchesGender && matchesRegion;
  });

  return (
    <section id="fighters" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono tracking-widest text-amber-400 uppercase bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/30">
            Heroes of the Struggle
          </span>
          <h2 className="text-3xl sm:text-5xl font-black mt-3 mb-4 text-slate-100">
            Freedom Fighters Gallery
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Honoring leaders across regions, genders, and communities who sacrificed everything for India's liberty.
          </p>

          {/* Search & Filters */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-3xl mx-auto">
            <input
              type="text"
              placeholder="Search by name, region, or title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-72 px-4 py-2.5 rounded-full bg-slate-900 border border-slate-700 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            
            <div className="flex gap-2 w-full sm:w-auto">
              <select
                value={selectedGender}
                onChange={(e) => setSelectedGender(e.target.value)}
                className="w-1/2 sm:w-auto px-4 py-2.5 rounded-full bg-slate-900 border border-slate-700 text-xs sm:text-sm text-slate-300 focus:outline-none focus:border-amber-500"
              >
                <option value="all">All Genders</option>
                <option value="Male">Male Heroes</option>
                <option value="Female">Female Leaders</option>
              </select>

              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-1/2 sm:w-auto px-4 py-2.5 rounded-full bg-slate-900 border border-slate-700 text-xs sm:text-sm text-slate-300 focus:outline-none focus:border-amber-500"
              >
                <option value="all">All Regions</option>
                <option value="North">North India</option>
                <option value="South">South India</option>
                <option value="East">East & NE India</option>
                <option value="West">West India</option>
                <option value="Central">Central India</option>
              </select>
            </div>
          </div>
        </div>

        {/* Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFighters.map((hero) => (
            <div
              key={hero.id}
              onClick={() => onSelectFighter(hero)}
              className="group rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/80 shadow-xl hover:shadow-[0_12px_35px_rgba(255,153,51,0.2)] transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between"
            >
              {/* Card Image Container */}
              <div className="relative w-full h-56 overflow-hidden bg-slate-950">
                <img
                  src={hero.image}
                  alt={hero.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90" />
                
                {/* Region Tag Badge */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-slate-950/80 border border-slate-700/80 text-[10px] font-mono font-bold text-amber-400 backdrop-blur-sm">
                  {hero.region}
                </div>
              </div>

              {/* Card Content Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-100 text-lg group-hover:text-amber-400 transition-colors">
                    {hero.name}
                  </h3>
                  <p className="text-xs text-amber-500/90 font-semibold mb-2">
                    {hero.title}
                  </p>
                  <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed mb-4">
                    {hero.bio}
                  </p>
                </div>

                {/* Footer Bar */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-amber-300/80">{hero.years}</span>
                  <button className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/40 text-amber-400 text-xs font-semibold group-hover:bg-amber-500 group-hover:text-slate-950 transition-all">
                    Adopt Card →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
