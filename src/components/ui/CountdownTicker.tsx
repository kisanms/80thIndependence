import { useEffect, useState } from 'react';

export default function CountdownTicker() {
  const [timeLeft, setTimeLeft] = useState<string>('Loading...');

  useEffect(() => {
    // 81st Independence Day: 15 August 2027
    const targetDate = new Date('2027-08-15T00:00:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        setTimeLeft('Happy 81st Independence Day! 🇮🇳');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s until 81st Independence Day`);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="countdown-ticker" aria-live="polite">
      {timeLeft}
    </div>
  );
}