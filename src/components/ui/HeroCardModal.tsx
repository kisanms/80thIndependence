import { useRef } from 'react';
import { Fighter } from '../sections/FightersSection';

interface HeroCardModalProps {
  fighter: Fighter | null;
  onClose: () => void;
}

export default function HeroCardModal({ fighter, onClose }: HeroCardModalProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  if (!fighter) return null;

  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 1000;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      // Dark Background
      ctx.fillStyle = '#0A0E1A';
      ctx.fillRect(0, 0, 800, 1000);

      // Gold Outer Border
      ctx.strokeStyle = '#FF9933';
      ctx.lineWidth = 12;
      ctx.strokeRect(20, 20, 760, 960);

      // Top Tricolor Banner
      ctx.fillStyle = '#FF9933';
      ctx.fillRect(40, 40, 720, 15);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(40, 55, 720, 15);
      ctx.fillStyle = '#138808';
      ctx.fillRect(40, 70, 720, 15);

      // Title
      ctx.fillStyle = '#FFD700';
      ctx.font = 'bold 34px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('INDIA @80 — HEROES OF FREEDOM', 400, 140);

      // Draw Fighter Image onto Canvas
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = fighter.image;
      img.onload = () => {
        // Draw centered image frame
        ctx.drawImage(img, 250, 180, 300, 300);
        ctx.strokeStyle = '#FF9933';
        ctx.lineWidth = 4;
        ctx.strokeRect(250, 180, 300, 300);

        // Name & Title
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText(fighter.name, 400, 530);

        ctx.fillStyle = '#FF9933';
        ctx.font = 'italic 26px sans-serif';
        ctx.fillText(fighter.title, 400, 575);

        ctx.fillStyle = '#94A3B8';
        ctx.font = '20px monospace';
        ctx.fillText(`${fighter.years}  •  ${fighter.region}`, 400, 615);

        // Quote Box
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(80, 650, 640, 180);
        ctx.strokeStyle = '#FF9933';
        ctx.lineWidth = 2;
        ctx.strokeRect(80, 650, 640, 180);

        ctx.fillStyle = '#FFD700';
        ctx.font = 'italic 24px Georgia, serif';
        
        const quoteWords = `"${fighter.quote}"`.split(' ');
        let line = '';
        let y = 700;
        for (let n = 0; n < quoteWords.length; n++) {
          const testLine = line + quoteWords[n] + ' ';
          const metrics = ctx.measureText(testLine);
          if (metrics.width > 580 && n > 0) {
            ctx.fillText(line, 400, y);
            line = quoteWords[n] + ' ';
            y += 35;
          } else {
            line = testLine;
          }
        }
        ctx.fillText(line, 400, y);

        // Footer
        ctx.fillStyle = '#138808';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('JAI HIND  •  15 AUGUST 2026', 400, 910);

        // Trigger Download
        const link = document.createElement('a');
        link.download = `India80_Hero_${fighter.name.replace(/\s+/g, '_')}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      };
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-slate-900 border border-amber-500/60 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2.5 rounded-full bg-slate-800 border border-slate-700"
        >
          ✕
        </button>

        {/* Card Content Preview */}
        <div ref={cardRef} className="text-center p-6 rounded-2xl bg-slate-950 border border-slate-800 relative overflow-hidden">
          <div className="w-36 h-36 mx-auto mb-4 rounded-2xl overflow-hidden border-2 border-amber-500 shadow-lg">
            <img src={fighter.image} alt={fighter.name} className="w-full h-full object-cover object-top" />
          </div>

          <h3 className="text-2xl font-black text-slate-100 mb-1">{fighter.name}</h3>
          <p className="text-amber-400 text-sm font-semibold mb-2">{fighter.title}</p>
          <span className="text-xs font-mono text-slate-400 block mb-6">{fighter.years} • {fighter.region}</span>

          <div className="p-4 rounded-xl bg-slate-900 border-l-4 border-amber-500 text-amber-200/90 italic text-sm mb-6">
            "{fighter.quote}"
          </div>

          <p className="text-xs text-slate-300 leading-relaxed mb-4">{fighter.bio}</p>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex gap-4 justify-center">
          <button
            onClick={handleDownload}
            className="w-full py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-sm shadow-lg hover:shadow-amber-500/30 hover:scale-105 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>📥 Download Social Share Card</span>
          </button>
        </div>
      </div>
    </div>
  );
}
