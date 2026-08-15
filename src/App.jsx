import { useRef, useState } from 'react';
import LoaderSequence from './components/LoaderSequence';
import India80Content from './components/India80Content';
import Navbar from './components/ui/Navbar';
import AudioManager from './components/ui/AudioManager';

function App() {
  const [appReady, setAppReady] = useState(false);
  const [isDusk, setIsDusk] = useState(true);
  const [isHighContrast, setIsHighContrast] = useState(false);

  // Ref to AudioManager's play function — called inside the user-click event (Reveal click)
  const playAudioRef = useRef(null);

  const handleAppReady = () => {
    // This is called directly from a click event — browsers allow audio here
    if (playAudioRef.current) {
      playAudioRef.current();
    }
    setAppReady(true);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      isHighContrast
        ? 'contrast-200 saturate-200 bg-black text-white'
        : isDusk
        ? 'bg-slate-950 text-slate-100'
        : 'bg-slate-900 text-slate-50'
    }`}>
      {/* AudioManager never auto-plays; we call playRef from the user click above */}
      <AudioManager playRef={playAudioRef} />

      {!appReady ? (
        <LoaderSequence onAppReady={handleAppReady} />
      ) : (
        <>
          <Navbar
            isDusk={isDusk}
            onToggleDusk={() => setIsDusk(!isDusk)}
            isHighContrast={isHighContrast}
            onToggleHighContrast={() => setIsHighContrast(!isHighContrast)}
          />
          <India80Content />
        </>
      )}
    </div>
  );
}

export default App;