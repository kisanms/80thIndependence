import { useState } from 'react';
import HeroSection from './sections/HeroSection';
import TimelineSection from './sections/TimelineSection';
import FightersSection, { Fighter } from './sections/FightersSection';
import ArmedForcesSection from './sections/ArmedForcesSection';
import ScienceTechSection from './sections/ScienceTechSection';
import HealthSection from './sections/HealthSection';
import UnityMapSection from './sections/UnityMapSection';
import ProgressSection from './sections/ProgressSection';
import VoicesSection from './sections/VoicesSection';
import TributeWallSection from './sections/TributeWallSection';
import QuizSection from './sections/QuizSection';
import HeroCardModal from './ui/HeroCardModal';
import Footer from './ui/Footer';

export default function India80Content() {
  const [selectedFighter, setSelectedFighter] = useState<Fighter | null>(null);

  const scrollToQuiz = () => {
    const el = document.getElementById('quiz');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="w-full min-h-screen bg-slate-950 text-slate-100 relative">
      <HeroSection onExploreQuiz={scrollToQuiz} />
      <TimelineSection />
      <FightersSection onSelectFighter={(hero) => setSelectedFighter(hero)} />
      <ArmedForcesSection />
      <ScienceTechSection />
      <HealthSection />
      <UnityMapSection />
      <ProgressSection />
      <VoicesSection />
      <TributeWallSection />
      <QuizSection />
      <Footer />

      {/* Hero Share Card Generator Modal */}
      <HeroCardModal
        fighter={selectedFighter}
        onClose={() => setSelectedFighter(null)}
      />
    </main>
  );
}
