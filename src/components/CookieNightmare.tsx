import { useEffect, useState } from 'react';
import { rageAudio } from '../lib/audio';

interface CookieNightmareProps {
  visible: boolean;
  onAcceptAll: () => void;
  onRejectAttempt: () => void;
  onDismissCompletely: () => void;
}

const COOKIE_OPTIONS = [
  { id: 'c1', label: 'Essential Cookies (cannot uncheck, trust us)' },
  { id: 'c2', label: 'Let Greg from marketing watch you blink' },
  { id: 'c3', label: 'Auto-subscribe to 14 fax newsletters' },
  { id: 'c4', label: 'Save how mad you look in localStorage' },
  { id: 'c5', label: 'Remind your mom about your search history' },
  { id: 'c6', label: 'Download 0.4 MB of pure inconvenience' },
];

export function CookieNightmare({
  visible,
  onAcceptAll,
  onRejectAttempt,
  onDismissCompletely,
}: CookieNightmareProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    c1: true,
    c2: true,
    c3: true,
    c4: true,
    c5: true,
    c6: true,
  });
  const [rejectOffset, setRejectOffset] = useState({ x: 0, y: 0 });
  const [rejectTries, setRejectTries] = useState(0);
  const [warning, setWarning] = useState('');

  // Infuriatingly turn a random unchecked cookie back ON!
  useEffect(() => {
    if (!visible) return;
    const t = window.setInterval(() => {
      setChecked((prev) => {
        const offKeys = COOKIE_OPTIONS.slice(1)
          .map((o) => o.id)
          .filter((id) => !prev[id]);
        if (offKeys.length === 0) return prev;
        const pick = offKeys[Math.floor(Math.random() * offKeys.length)];
        setWarning('Oops! We re-enabled one for your "convenience".');
        return { ...prev, [pick]: true };
      });
    }, 3400);
    return () => window.clearInterval(t);
  }, [visible]);

  if (!visible) return null;

  const handleToggle = (id: string) => {
    if (id === 'c1') {
      rageAudio.playBuzzer();
      setWarning('Nice try. That cookie keeps the annoying buttons glued on.');
      return;
    }
    rageAudio.playBonk();
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleRejectHover = () => {
    if (rejectTries < 4) {
      setRejectTries((r) => r + 1);
      setRejectOffset({
        x: (Math.random() > 0.5 ? 1 : -1) * (40 + Math.random() * 85),
        y: -15 - Math.random() * 45,
      });
      rageAudio.playBoing();
      onRejectAttempt();
    }
  };

  const allOptionalOff = COOKIE_OPTIONS.slice(1).every((o) => !checked[o.id]);

  return (
    <div className="fixed bottom-3 left-3 right-3 sm:left-6 sm:right-6 z-50 max-w-3xl mx-auto shitty-box p-4 animate-rainbow border-4">
      <div className="bg-[#000080] text-white px-2.5 py-1 flex items-center justify-between text-xs font-bold mb-3">
        <span>We TOTALLY Respect Your Privacy!! (Cookies.exe)</span>
        <button
          type="button"
          onClick={() => {
            rageAudio.playBuzzer();
            setWarning('The X button is purely decorative. Pick a button below!');
          }}
          className="shitty-btn px-1.5 py-0 text-[11px] leading-tight text-black"
        >
          X
        </button>
      </div>

      <p className="text-sm font-bold text-[#990000] mb-2">
        Before you fail to use this website, please manually uncheck these 6 tiny boxes while they turn themselves back on:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-3 bg-[#ffffcc] border-2 border-[#cc9900] p-2.5 text-xs">
        {COOKIE_OPTIONS.map((opt) => (
          <label
            key={opt.id}
            className="flex items-start gap-2 cursor-pointer select-none"
          >
            <input
              type="checkbox"
              checked={Boolean(checked[opt.id])}
              onChange={() => handleToggle(opt.id)}
              className="mt-0.5 accent-[#ff0000]"
            />
            <span className={opt.id === 'c1' ? 'font-bold text-[#555]' : 'text-black'}>
              {opt.label}
            </span>
          </label>
        ))}
      </div>

      {warning && (
        <p className="text-xs font-bold bg-[#ff0000] text-[#ffff00] px-2 py-1 mb-3">
          {warning}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onMouseEnter={handleRejectHover}
          onClick={() => {
            if (allOptionalOff || rejectTries >= 4) {
              rageAudio.playBonk();
              onDismissCompletely();
            } else {
              handleRejectHover();
            }
          }}
          style={{
            transform: `translate3d(${rejectOffset.x}px, ${rejectOffset.y}px, 0)`,
          }}
          className="shitty-btn px-1.5 py-0.5 text-[10px] text-[#666] transition-transform duration-150"
        >
          {rejectTries >= 4 ? 'fine, reject' : 'rejct'}
        </button>

        <button
          type="button"
          onClick={() => {
            rageAudio.playBuzzer();
            onAcceptAll();
          }}
          className="shitty-btn-lime px-6 py-2.5 text-sm sm:text-base uppercase tracking-wide animate-bad-blink cursor-pointer"
        >
          ACCEPT ALL &amp; MAKE IT WORSE
        </button>
      </div>
    </div>
  );
}
