import { useState } from 'react';
import Loader from './ui/Loader';
import Counter from './ui/Counter';
import Reveal from './ui/Reveal';

interface LoaderSequenceProps {
  onAppReady: () => void;
}

export default function LoaderSequence({ onAppReady }: LoaderSequenceProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  return (
    <div className="relative w-full h-full">
      {step === 1 && (
        <Loader onComplete={() => setStep(2)} />
      )}
      
      {step === 2 && (
        <Counter onComplete={() => setStep(3)} />
      )}

      {step === 3 && (
        <Reveal onEnterApp={onAppReady} />
      )}
    </div>
  );
}
