import { useState } from 'react';
import { rageAudio } from '../lib/audio';

interface BadCaptchaModalProps {
  open: boolean;
  onPass: () => void;
  onClose: () => void;
}

const CAPTCHA_TILES = [
  'beige wall',
  'cold soup',
  'Monday 7am',
  'wet sock',
  'slow WiFi',
  'empty pen',
  'group chat',
  '404 page',
  'flat soda',
];

export function BadCaptchaModal({
  open,
  onPass,
  onClose,
}: BadCaptchaModalProps) {
  const [selected, setSelected] = useState<number[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [msg, setMsg] = useState('');

  if (!open) return null;

  const toggle = (idx: number) => {
    rageAudio.playBonk();
    setSelected((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleVerify = () => {
    if (attempts < 2) {
      rageAudio.playBuzzer();
      setAttempts((a) => a + 1);
      setSelected([]);
      setMsg(
        attempts === 0
          ? 'Wrong!! You missed 0.4 pixels of sadness. Also your selections vanished.'
          : 'Still wrong! Even a toaster would pick better. One more try!'
      );
      return;
    }
    rageAudio.playBoing();
    setMsg('');
    setAttempts(0);
    setSelected([]);
    onPass();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/55">
      <div className="w-full max-w-sm shitty-box p-2 bg-[#ece9d8]">
        <div className="bg-[#0000cc] text-white p-3 mb-2">
          <p className="text-[11px] uppercase tracking-wide">
            Security Verification (super real)
          </p>
          <p className="text-base font-bold leading-tight mt-0.5">
            Select every square that looks slightly disappointed
          </p>
        </div>

        <div className="grid grid-cols-3 gap-1.5 mb-2">
          {CAPTCHA_TILES.map((label, idx) => {
            const active = selected.includes(idx);
            return (
              <button
                key={label}
                type="button"
                onClick={() => toggle(idx)}
                className={`h-20 p-2 text-xs font-bold border-2 transition-transform duration-100 cursor-pointer hover:scale-95 hover:rotate-2 ${
                  active
                    ? 'bg-[#00e600] border-[#004400] text-black scale-90'
                    : 'bg-[#d8d4c8] border-[#666] text-[#222]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {msg && (
          <p className="text-xs font-bold bg-[#ff0000] text-[#ffff00] p-1.5 mb-2">
            {msg}
          </p>
        )}

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              rageAudio.playBuzzer();
              onClose();
            }}
            className="shitty-btn px-2 py-1 text-xs"
          >
            Give Up
          </button>
          <button
            type="button"
            onClick={handleVerify}
            className="shitty-btn-lime px-4 py-1.5 text-xs uppercase cursor-pointer"
          >
            Verify ({attempts}/3 tries)
          </button>
        </div>
      </div>
    </div>
  );
}
