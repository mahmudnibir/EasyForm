import { useEffect, useRef, useState } from 'react';
import { rageAudio } from '../lib/audio';

export type CursorChaosMode = 'off' | 'drift' | 'inverted' | 'swarm';

interface HijackedCursorProps {
  mode: CursorChaosMode;
  onAutoHijack: (msg: string) => void;
  onFlySwat: () => void;
}

interface FlyState {
  id: number;
  x: number;
  y: number;
  angle: number;
}

interface FakeRipple {
  id: number;
  x: number;
  y: number;
}

function FakeArrowSvg({
  label,
  tint = '#ffffff',
  frozen = false,
}: {
  label?: string;
  tint?: string;
  frozen?: boolean;
}) {
  return (
    <div className="relative pointer-events-none select-none">
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        className={`drop-shadow-[1px_2px_1px_rgba(0,0,0,0.65)] ${
          frozen ? 'opacity-70' : ''
        }`}
      >
        <path
          d="M4 2L19.5 11.2L12.6 12.8L15.4 19.6L12.2 21L9.4 14.1L4 19V2Z"
          fill={tint}
          stroke="#000000"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      {(label || frozen) && (
        <span className="absolute left-5 top-4 whitespace-nowrap bg-[#ffffaa] border border-black px-1 text-[10px] font-bold text-black shadow-[2px_2px_0_rgba(0,0,0,0.4)]">
          {frozen ? 'buffering mouse...' : label}
        </span>
      )}
    </div>
  );
}

export function HijackedCursor({
  mode,
  onAutoHijack,
  onFlySwat,
}: HijackedCursorProps) {
  const realRef = useRef({ x: 300, y: 260 });
  const fakeRef = useRef({ x: 300, y: 260 });
  const frozenUntilRef = useRef(0);
  const autoTargetRef = useRef<{ x: number; y: number; until: number } | null>(
    null
  );
  const [fakePos, setFakePos] = useState({ x: 300, y: 260 });
  const [frozen, setFrozen] = useState(false);
  const [ripples, setRipples] = useState<FakeRipple[]>([]);
  const [trail, setTrail] = useState<{ x: number; y: number }[]>([]);
  const [decoys, setDecoys] = useState([
    { x: 220, y: 220 },
    { x: 460, y: 310 },
    { x: 640, y: 180 },
  ]);
  const [autoMsg, setAutoMsg] = useState<string>('');
  const [flies, setFlies] = useState<FlyState[]>([
    { id: 1, x: 420, y: 240, angle: 25 },
    { id: 2, x: 760, y: 380, angle: 160 },
  ]);

  // Keep the real system cursor visible at all times so the user can always interact.
  useEffect(() => {
    document.body.classList.remove('hijack-active');
  }, [mode]);

  // Track real mouse position
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      realRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Periodically seize the cursor on its own, steer it away, and fake-click!
  useEffect(() => {
    if (mode === 'off') {
      autoTargetRef.current = null;
      setAutoMsg('');
      setFrozen(false);
      return;
    }

    const hijackTimer = window.setInterval(() => {
      const roll = Math.random();

      if (roll < 0.28) {
        // Random cursor freeze lag spike
        frozenUntilRef.current = Date.now() + 950;
        setFrozen(true);
        rageAudio.playBonk();
        onAutoHijack('Mouse lagged out for 1 second.');
        window.setTimeout(() => setFrozen(false), 960);
        return;
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      const tx = 80 + Math.random() * Math.max(200, w - 160);
      const ty = 80 + Math.random() * Math.max(200, h - 160);
      autoTargetRef.current = { x: tx, y: ty, until: Date.now() + 1350 };

      const quips = [
        'Taking the wheel...',
        'Ooh look over here!',
        'Oops, sneezed!',
        'Clicking nothing for you...',
        'Recalibrating your aim...',
      ];
      const msg = quips[Math.floor(Math.random() * quips.length)];
      setAutoMsg(msg);
      rageAudio.playHijackBeep();
      onAutoHijack(msg);

      // Fake phantom click ripple halfway through the hijack
      window.setTimeout(() => {
        const id = Date.now();
        setRipples((prev) => [
          ...prev.slice(-3),
          { id, x: fakeRef.current.x, y: fakeRef.current.y },
        ]);
        rageAudio.playBonk();
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== id));
        }, 520);
      }, 650);

      window.setTimeout(() => {
        setAutoMsg('');
      }, 1350);
    }, mode === 'swarm' ? 3800 : 5200);

    return () => window.clearInterval(hijackTimer);
  }, [mode, onAutoHijack]);

  // Smooth animation loop driving the self-moving cursor + decoy swarm + mouse trail
  useEffect(() => {
    if (mode === 'off') return;
    let raf = 0;
    let frame = 0;

    const tick = (t: number) => {
      const now = Date.now();
      frame += 1;

      if (now >= frozenUntilRef.current) {
        const real = realRef.current;
        const w = window.innerWidth;
        const h = window.innerHeight;

        let targetX = real.x;
        let targetY = real.y;

        if (autoTargetRef.current && now < autoTargetRef.current.until) {
          targetX = autoTargetRef.current.x;
          targetY = autoTargetRef.current.y;
        } else if (mode === 'inverted') {
          targetX = w - real.x;
          targetY = h - real.y;
        } else {
          targetX =
            real.x +
            Math.sin(t * 0.0046) * (mode === 'swarm' ? 58 : 34) +
            Math.cos(t * 0.0021) * 20;
          targetY =
            real.y +
            Math.cos(t * 0.0041) * (mode === 'swarm' ? 48 : 28) +
            Math.sin(t * 0.0026) * 18;
        }

        targetX = Math.max(8, Math.min(w - 28, targetX));
        targetY = Math.max(8, Math.min(h - 28, targetY));

        const lerp = mode === 'inverted' ? 0.25 : 0.088;
        fakeRef.current = {
          x: fakeRef.current.x + (targetX - fakeRef.current.x) * lerp,
          y: fakeRef.current.y + (targetY - fakeRef.current.y) * lerp,
        };
        setFakePos({ x: fakeRef.current.x, y: fakeRef.current.y });

        if (mode === 'swarm' && frame % 3 === 0) {
          setTrail((prev) => [
            ...prev.slice(-5),
            { x: fakeRef.current.x, y: fakeRef.current.y },
          ]);
        }

        if (mode === 'swarm') {
          setDecoys([
            {
              x: (real.x + Math.sin(t * 0.0033) * 145 + w) % w,
              y: (real.y + Math.cos(t * 0.0042) * 115 + h) % h,
            },
            {
              x: w - ((real.x + Math.cos(t * 0.0028) * 95) % w),
              y: (real.y + Math.sin(t * 0.0052) * 135 + h) % h,
            },
            {
              x: Math.max(12, Math.min(w - 30, real.x + Math.sin(t * 0.0075) * 82)),
              y: Math.max(12, Math.min(h - 30, real.y - 72 + Math.cos(t * 0.0063) * 48)),
            },
          ]);
        }
      }

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [mode]);

  // Wandering annoying screen flies!
  useEffect(() => {
    const interval = window.setInterval(() => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setFlies((prev) =>
        prev.map((fly) => {
          const dx = (Math.random() - 0.5) * 125;
          const dy = (Math.random() - 0.5) * 95;
          const nx = Math.max(30, Math.min(w - 40, fly.x + dx));
          const ny = Math.max(90, Math.min(h - 60, fly.y + dy));
          const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
          return { ...fly, x: nx, y: ny, angle };
        })
      );
    }, 560);

    return () => window.clearInterval(interval);
  }, []);

  const handleSwatFly = (id: number) => {
    rageAudio.playBoing();
    onFlySwat();
    const w = window.innerWidth;
    const h = window.innerHeight;
    setFlies((prev) => {
      const rest = prev.filter((f) => f.id !== id);
      const toAdd = prev.length < 5 ? 2 : 1;
      const spawned: FlyState[] = Array.from({ length: toAdd }).map((_, idx) => ({
        id: Date.now() + idx,
        x: 60 + Math.random() * Math.max(180, w - 120),
        y: 120 + Math.random() * Math.max(160, h - 220),
        angle: Math.random() * 360,
      }));
      return [...rest, ...spawned];
    });
  };

  return (
    <>
      {/* Fake eyelash hair sitting on your screen */}
      <svg
        aria-hidden="true"
        width="54"
        height="36"
        viewBox="0 0 54 36"
        className="fixed top-[28%] right-[19%] z-[9990] pointer-events-none opacity-80"
      >
        <path
          d="M4 28 Q22 4 49 18"
          stroke="#1a120d"
          strokeWidth="1.25"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {/* Fake dead pixel */}
      <div
        aria-hidden="true"
        className="fixed top-[61%] left-[37%] w-[2px] h-[2px] bg-[#ff00ff] z-[9990] pointer-events-none"
      />

      {/* Buzzing clickable houseflies */}
      {flies.map((fly) => (
        <button
          key={fly.id}
          type="button"
          title="Swat me"
          aria-label="Virtual housefly"
          onClick={() => handleSwatFly(fly.id)}
          style={{
            transform: `translate3d(${fly.x}px, ${fly.y}px, 0) rotate(${fly.angle}deg)`,
          }}
          className="fixed left-0 top-0 z-40 p-2 bg-transparent border-0 transition-transform duration-500 ease-out cursor-pointer"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <ellipse cx="8" cy="11" rx="6" ry="3.2" fill="rgba(220,235,255,0.75)" stroke="#333" strokeWidth="0.8" transform="rotate(-28 8 11)" />
            <ellipse cx="16" cy="11" rx="6" ry="3.2" fill="rgba(220,235,255,0.75)" stroke="#333" strokeWidth="0.8" transform="rotate(28 16 11)" />
            <ellipse cx="12" cy="13" rx="3.4" ry="5.5" fill="#1b1b1b" />
            <circle cx="12" cy="7.5" r="2.2" fill="#2a0a0a" />
          </svg>
        </button>
      ))}

      {/* Fake phantom click ripples */}
      {ripples.map((r) => (
        <div
          key={r.id}
          style={{ left: r.x, top: r.y }}
          className="fixed w-8 h-8 rounded-full border-2 border-[#ff0000] pointer-events-none z-[9997] animate-ripple-pop"
        />
      ))}

      {/* Ghost cursor sand trail in swarm mode */}
      {mode === 'swarm' &&
        trail.map((pt, idx) => (
          <div
            key={idx}
            className="fixed left-0 top-0 z-[9996] pointer-events-none"
            style={{
              opacity: (idx + 1) / (trail.length + 2),
              transform: `translate3d(${pt.x}px, ${pt.y}px, 0)`,
            }}
          >
            <FakeArrowSvg tint="#ffff99" />
          </div>
        ))}

      {/* Self-moving hijacked cursor overlay */}
      {mode !== 'off' && (
        <div
          className="fixed left-0 top-0 z-[9999] pointer-events-none"
          style={{
            transform: `translate3d(${fakePos.x}px, ${fakePos.y}px, 0)`,
          }}
        >
          <FakeArrowSvg
            frozen={frozen}
            label={
              autoMsg ||
              (mode === 'inverted'
                ? 'UPSIDE DOWN'
                : mode === 'swarm'
                ? 'REAL? MAYBE'
                : undefined)
            }
            tint={autoMsg ? '#ffea00' : '#ffffff'}
          />
        </div>
      )}

      {/* Decoy swarm cursors */}
      {mode === 'swarm' &&
        decoys.map((d, idx) => (
          <div
            key={idx}
            className="fixed left-0 top-0 z-[9998] pointer-events-none opacity-90"
            style={{
              transform: `translate3d(${d.x}px, ${d.y}px, 0)`,
            }}
          >
            <FakeArrowSvg tint={idx === 1 ? '#ffe0f0' : '#e0ffff'} />
          </div>
        ))}
    </>
  );
}
