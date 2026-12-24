import { useEffect, useState } from 'react';
import { rageAudio } from '../lib/audio';

interface AnnoyingClippyProps {
  onShrinkFont: () => void;
  onSpawnPopup: (title: string, body: string) => void;
}

const CLIPPY_TIPS = [
  "It looks like you're trying to use this website! Would you like me to make the mouse slower?",
  "Pro tip: Squinting harder makes the sliders 0% more accurate!",
  "You seem tense. Have you tried clicking the exact same button 12 more times?",
  "I noticed you didn't read the 40-pixel-tall Terms box. Bold move.",
  "Reminder: Pressing ESC makes you look like a quitter (we still let you though).",
  "Your password is ugly. Even I wouldn't steal it.",
];

export function AnnoyingClippy({
  onShrinkFont,
  onSpawnPopup,
}: AnnoyingClippyProps) {
  const [tipIndex, setTipIndex] = useState(0);
  const [minimized, setMinimized] = useState(false);
  const [wobble, setWobble] = useState(false);

  // Rotate smug advice automatically
  useEffect(() => {
    const t = window.setInterval(() => {
      setTipIndex((i) => (i + 1) % CLIPPY_TIPS.length);
      setWobble(true);
      window.setTimeout(() => setWobble(false), 500);
      if (minimized) setMinimized(false); // Un-minimizes itself on its own!
    }, 9500);
    return () => window.clearInterval(t);
  }, [minimized]);

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => {
          rageAudio.playBoing();
          setMinimized(false);
        }}
        className="fixed bottom-4 right-4 z-[70] shitty-btn px-2 py-1 text-[11px] bg-[#ffff99]"
      >
        Clippy (coming back soon)
      </button>
    );
  }

  return (
    <div
      className={`fixed bottom-4 right-4 z-[70] w-64 shitty-box bg-[#ffffcc] p-2.5 border-2 border-black transition-transform duration-200 ${
        wobble ? '-rotate-3 scale-105' : 'rotate-1'
      }`}
    >
      <div className="flex items-start gap-2.5">
        {/* Goofy original SVG paperclip mascot */}
        <svg
          width="36"
          height="46"
          viewBox="0 0 36 46"
          className="shrink-0 mt-0.5"
          aria-hidden="true"
        >
          <path
            d="M11 33V12a7 7 0 0 1 14 0v22a10 10 0 0 1-20 0V14"
            fill="none"
            stroke="#3a3a3a"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="14" cy="18" r="3.2" fill="#fff" stroke="#000" strokeWidth="1" />
          <circle cx="22" cy="18" r="3.2" fill="#fff" stroke="#000" strokeWidth="1" />
          <circle cx="15" cy="18.6" r="1.4" fill="#000" />
          <circle cx="21" cy="18.6" r="1.4" fill="#000" />
          <path d="M11 13.5 L16.5 14.5" stroke="#000" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M25 13.5 L19.5 14.5" stroke="#000" strokeWidth="1.4" strokeLinecap="round" />
        </svg>

        <div className="space-y-2 text-xs text-black min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-[#990000]">Unhelpful Clip</span>
            <button
              type="button"
              onClick={() => {
                rageAudio.playBonk();
                setMinimized(true);
              }}
              className="shitty-btn px-1 py-0 text-[10px] leading-tight"
            >
              _
            </button>
          </div>
          <p className="leading-snug font-bold">{CLIPPY_TIPS[tipIndex]}</p>
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            <button
              type="button"
              onClick={() => {
                rageAudio.playBuzzer();
                onShrinkFont();
                setTipIndex((i) => (i + 1) % CLIPPY_TIPS.length);
              }}
              className="shitty-btn px-2 py-0.5 text-[10px]"
            >
              Go Away
            </button>
            <button
              type="button"
              onClick={() => {
                rageAudio.playBoing();
                onSpawnPopup(
                  'Extra Help!',
                  'You clicked "More Tips"! There are no real tips. Good luck!'
                );
              }}
              className="shitty-btn px-2 py-0.5 text-[10px] bg-[#ffea00]"
            >
              More Tips
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
