import { ChangeEvent, useCallback, useEffect, useRef, useState } from 'react';
import { AnnoyingClippy } from './components/AnnoyingClippy';
import { BadCaptchaModal } from './components/BadCaptchaModal';
import { CookieNightmare } from './components/CookieNightmare';
import { CursorChaosMode, HijackedCursor } from './components/HijackedCursor';
import { ShittyPopup, ShittyPopups } from './components/ShittyPopups';
import {
  GitHubSocialIcon,
  InstagramSocialIcon,
  XSocialIcon,
  YouTubeSocialIcon,
} from './components/SocialIcons';
import { rageAudio } from './lib/audio';
import {
  loadRageMemory,
  RageMemory,
  resetRageMemory,
  saveRageMemory,
} from './lib/rageMemory';

const POPUP_BANK = [
  {
    title: 'CONGRATULATIONS!!',
    body: 'You are our 1,000,000th slightly annoyed visitor today!! Claim nothing right now!',
    buttonText: 'Claim Nothing',
    bg: '#ffff99',
    spawnOnClose: true,
  },
  {
    title: 'MouseTip.exe',
    body: 'Pro tip: Stop waving your mouse like you are swatting bees. It makes the cursor nervous.',
    buttonText: 'Okay Sorry',
    bg: '#d4d0c8',
  },
  {
    title: 'CRITICAL WARNING (jk)',
    body: 'We detected you trying to leave a 1-star review in your head. Please reconsider.',
    buttonText: 'I Will Not',
    bg: '#ffcccc',
  },
  {
    title: 'Update Downloading...',
    body: 'Installing 42 MB of extra crooked borders. Do not unplug your toaster.',
    buttonText: 'Wait Forever',
    bg: '#ccffcc',
  },
  {
    title: 'Did you mean Cancel?',
    body: 'You hovered near a button with bad posture. We saved nothing just to be safe.',
    buttonText: 'Thanks I Hate It',
    bg: '#d9e8ff',
  },
];

const BAD_COUNTRIES = [
  '-- Pick a vibes location --',
  'Canada (probably)',
  'Ohio (locked for maintenance)',
  'Atlantis (out of stock)',
  'Moon (shipping extra)',
  'France (maybe tomorrow)',
  'Florida (are you sure?)',
  'Australia (already upside down)',
  'My Mom’s House',
];

function formatPhone(num: number): string {
  const s = String(Math.floor(num)).padStart(10, '0');
  return `(${s.slice(0, 3)}) ${s.slice(3, 6)}-${s.slice(6, 10)}`;
}

function sumDigits(text: string): number {
  let sum = 0;
  for (const ch of text) {
    if (ch >= '0' && ch <= '9') sum += Number(ch);
  }
  return sum;
}

export default function App() {
  const initMemRef = useRef<RageMemory | null>(null);
  if (!initMemRef.current) initMemRef.current = loadRageMemory();
  const [memory, setMemory] = useState<RageMemory>(initMemRef.current);

  // Start immediately with the self-moving hijacked cursor active!
  const [cursorMode, setCursorMode] = useState<CursorChaosMode>('drift');
  const [drunkMode, setDrunkMode] = useState(false);
  const [upsideDown, setUpsideDown] = useState(false);
  const [tinyFont, setTinyFont] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [musicOn, setMusicOn] = useState(false);
  const [layoutAdOpen, setLayoutAdOpen] = useState(false);
  const [adSkipCountdown, setAdSkipCountdown] = useState(999);
  const [spectators, setSpectators] = useState(342);

  const [navOrder, setNavOrder] = useState(['Home', 'Pricing', 'Support', 'FAQ']);
  const [statusBanner, setStatusBanner] = useState(
    'Your 10-second signup is going GREAT!! (Estimated wait: 44 minutes)'
  );

  // Infuriating form state
  const [name, setName] = useState('');
  const [nameQuip, setNameQuip] = useState('');
  const [email, setEmail] = useState('');
  const [emailQuip, setEmailQuip] = useState('');
  const [password, setPassword] = useState('');
  const [country, setCountry] = useState(BAD_COUNTRIES[0]);
  const [phoneNum, setPhoneNum] = useState(5550192834);
  const [birthYear, setBirthYear] = useState(1998);
  const [spinningYear, setSpinningYear] = useState(false);
  const [volume, setVolume] = useState(35);
  const [loadPct, setLoadPct] = useState(99);
  const [robotChecked, setRobotChecked] = useState(false);
  const [robotOffset, setRobotOffset] = useState({ x: 0, y: 0 });
  const [captchaOpen, setCaptchaOpen] = useState(false);
  const [captchaPassed, setCaptchaPassed] = useState(false);
  const [buttonsSwapped, setButtonsSwapped] = useState(false);
  const [submitOffset, setSubmitOffset] = useState({ x: 0, y: 0 });
  const [submitMisses, setSubmitMisses] = useState(0);

  // Cookie nightmare + stacking popups
  const [cookieOpen, setCookieOpen] = useState(true);
  const [popups, setPopups] = useState<ShittyPopup[]>([]);
  const [socialOffsets, setSocialOffsets] = useState<
    Record<string, { x: number; y: number }>
  >({});
  const [socialToast, setSocialToast] = useState('');
  const [starRating, setStarRating] = useState(5);
  const [starMsg, setStarMsg] = useState('Hover to rate us fairly!');
  const [copyMsg, setCopyMsg] = useState('');

  const clickTimesRef = useRef<number[]>([]);
  const popupCounterRef = useRef(0);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const lastScrollNudgeRef = useRef(0);

  const bumpMemory = useCallback(
    (patch: (prev: RageMemory) => Partial<RageMemory>) => {
      setMemory((prev) => {
        const next = { ...prev, ...patch(prev) };
        saveRageMemory(next);
        return next;
      });
    },
    []
  );

  const spawnPopup = useCallback((custom?: Partial<ShittyPopup>) => {
    const template =
      POPUP_BANK[popupCounterRef.current % POPUP_BANK.length];
    popupCounterRef.current += 1;
    const x = 30 + Math.random() * Math.max(120, window.innerWidth - 360);
    const y = 90 + Math.random() * Math.max(120, window.innerHeight - 280);
    setPopups((prev) => [
      ...prev.slice(-5),
      {
        id: Date.now() + popupCounterRef.current,
        title: custom?.title ?? template.title,
        body: custom?.body ?? template.body,
        buttonText: custom?.buttonText ?? template.buttonText,
        bg: custom?.bg ?? template.bg,
        x,
        y,
        spawnOnClose: custom?.spawnOnClose ?? template.spawnOnClose,
      },
    ]);
  }, []);

  // ESC always frees the real cursor & flips page upright (safe escape hatch)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCursorMode('off');
        setDrunkMode(false);
        setUpsideDown(false);
        setTinyFont(false);
        setStatusBanner('Emergency ESC pressed! Your mouse is free... for now.');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Annoying browser tab title rotator + away-tab nagging
  useEffect(() => {
    const titles = [
      'EasyForm Pro — 99% Stuck (jk)',
      '(1) New Regret — EasyForm Pro',
      'EasyForm Pro — 100% Free*',
      'PLEASE CLICK SOMETHING',
    ];
    let idx = 0;
    const interval = window.setInterval(() => {
      if (document.hidden) {
        document.title = idx % 2 === 0 ? 'HEY!! COME BACK!!' : 'YOUR CURSOR MISSES YOU';
      } else {
        document.title = titles[idx % titles.length];
      }
      idx += 1;
    }, 2200);
    return () => window.clearInterval(interval);
  }, []);

  // Copy-text sabotage toast
  useEffect(() => {
    const onCopy = () => {
      rageAudio.playBoing();
      setCopyMsg('Copied! Hope you enjoy pasting our garbage.');
      window.setTimeout(() => setCopyMsg(''), 3500);
    };
    window.addEventListener('copy', onCopy);
    return () => window.removeEventListener('copy', onCopy);
  }, []);

  // Sneaky occasional scroll-back nudge when scrolling too low
  useEffect(() => {
    const onScroll = () => {
      const now = Date.now();
      if (
        window.scrollY > 420 &&
        now - lastScrollNudgeRef.current > 18000
      ) {
        lastScrollNudgeRef.current = now;
        window.scrollBy({ top: -110, behavior: 'smooth' });
        setStatusBanner('Oops! Scrolled too fast. Put you back 110px.');
        rageAudio.playBoing();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Unlock audio on first gesture + detect rage clicking
  useEffect(() => {
    const onPointerDown = () => {
      rageAudio.unlock();
      const now = Date.now();
      clickTimesRef.current = clickTimesRef.current.filter((t) => now - t < 1000);
      clickTimesRef.current.push(now);
      if (clickTimesRef.current.length >= 4) {
        clickTimesRef.current = [];
        rageAudio.playBuzzer();
        bumpMemory((p) => ({ rageClicks: p.rageClicks + 1 }));
        setStatusBanner('WHOA!! Calm down, click-maniac! Added 1 extra popup.');
        spawnPopup({
          title: 'Rage Click Detected!!',
          body: 'You clicked 4 times in one second. Did that make the website better? No.',
          buttonText: 'I Regret Nothing',
          bg: '#ffcccc',
        });
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [bumpMemory, spawnPopup]);

  // Sneaky Cumulative Layout Shift ad banner that pushes the whole form down!
  useEffect(() => {
    const t = window.setInterval(() => {
      setLayoutAdOpen((prev) => {
        if (!prev) {
          setAdSkipCountdown(999);
          setSpectators((s) => s + Math.floor(Math.random() * 19) + 3);
        }
        return !prev;
      });
    }, 11500);
    return () => window.clearInterval(t);
  }, []);

  // Fake countdown that ticks backwards randomly!
  useEffect(() => {
    if (!layoutAdOpen) return;
    const t = window.setInterval(() => {
      setAdSkipCountdown((c) => (c > 980 ? c - 1 : c + 12));
    }, 1000);
    return () => window.clearInterval(t);
  }, [layoutAdOpen]);

  // Leaking volume / patience meter!
  useEffect(() => {
    const t = window.setInterval(() => {
      setVolume((v) => (v > 0 ? Math.max(0, v - 2) : 0));
    }, 340);
    return () => window.clearInterval(t);
  }, []);

  // Troll loading bar that drops backwards from 99%
  useEffect(() => {
    const t = window.setInterval(() => {
      setLoadPct((pct) => {
        if (pct >= 99) return 22;
        if (pct < 85) return pct + 7;
        return Math.min(99, pct + 1);
      });
    }, 1750);
    return () => window.clearInterval(t);
  }, []);

  // Initial welcome popup after short delay
  useEffect(() => {
    const t = window.setTimeout(() => {
      spawnPopup({
        title:
          memory.visits > 1
            ? `Welcome Back (Visit #${memory.visits})`
            : 'CursorHelp 2004 Activated!',
        body:
          memory.visits > 1
            ? 'Did you refresh thinking this garbage website would fix itself? LOL.'
            : 'We released a rogue fake cursor to wander around and distract you! Your real mouse still works (mostly).',
        buttonText: 'Love It',
        bg: '#ffff99',
      });
    }, 850);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cursed name input: randomly jumps cursor to start + doubles letters!
  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    rageAudio.playTypeBeep();

    if (val.length > 0 && val.length % 4 === 0) {
      val = val + val[val.length - 1];
      setNameQuip('Sticky keyboard simulator: doubled your letter + moved cursor!');
      window.setTimeout(() => {
        if (nameRef.current) {
          nameRef.current.setSelectionRange(0, 0);
        }
      }, 0);
    } else if (val.toLowerCase() === 'kevin') {
      val = 'Kevvin (probably)';
      setNameQuip('Fixed your spelling automatically.');
    } else if (val.length >= 12) {
      setNameQuip('Too long. Sounds fake. Keep typing if you want.');
    }
    setName(val);
  };

  // Sabotaged Email input
  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    rageAudio.playTypeBeep();
    if (val.includes('@gmail.com')) {
      val = val.replace('@gmail.com', '@hotmail-trial.biz');
      setEmailQuip('Upgraded you from Gmail to a much worse provider!');
    } else if (val.includes('@yahoo.com')) {
      val = val.replace('@yahoo.com', '@aol-fax.net');
      setEmailQuip('Moved your inbox to 1997.');
    }
    setEmail(val);
  };

  // Insane password rules
  const pwdSum = sumDigits(password);
  const pwdRules = [
    { ok: password.length >= 6, text: 'At least 6 characters long' },
    { ok: password.toLowerCase().includes('sorry'), text: 'Must contain the word "sorry"' },
    { ok: password.includes('!'), text: 'Must scream with at least one "!"' },
    { ok: pwdSum === 17, text: `Digits must add up to 17 (yours: ${pwdSum})` },
    {
      ok: password.length > 0 && !password.toLowerCase().includes('a'),
      text: 'Must NOT contain the letter "a"',
    },
  ];
  const allPwdOk = pwdRules.every((r) => r.ok);

  // Birth year slot machine
  const handleSpinYear = () => {
    if (spinningYear) return;
    setSpinningYear(true);
    rageAudio.playBoing();
    let ticks = 0;
    const t = window.setInterval(() => {
      setBirthYear(1905 + Math.floor(Math.random() * 190));
      ticks += 1;
      if (ticks > 16) {
        window.clearInterval(t);
        setSpinningYear(false);
        const picked = 1912 + Math.floor(Math.random() * 114);
        setBirthYear(picked);
        setStatusBanner(`Great news! We assigned your birth year as ${picked}.`);
      }
    }, 65);
  };

  const handleNavShuffle = () => {
    rageAudio.playBoing();
    setNavOrder((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  const handleSubmitHover = () => {
    if (submitMisses < 3) {
      setButtonsSwapped((s) => !s);
      setSubmitMisses((m) => m + 1);
      setSubmitOffset({
        x: (Math.random() > 0.5 ? 1 : -1) * (45 + Math.random() * 90),
        y: (Math.random() > 0.5 ? 1 : -1) * (15 + Math.random() * 26),
      });
      rageAudio.playBoing();
      bumpMemory((p) => ({ buttonsMissed: p.buttonsMissed + 1 }));
    }
  };

  const handleFormAction = (which: 'left' | 'right') => {
    const isErase =
      (which === 'left' && buttonsSwapped) ||
      (which === 'right' && !buttonsSwapped);

    if (isErase) {
      rageAudio.playBuzzer();
      setName('');
      setEmail('');
      setPassword('');
      setPhoneNum(5550000000);
      setVolume(5);
      setRobotChecked(false);
      setCaptchaPassed(false);
      setNameQuip('WHOOPS! You clicked Clear Everything!! Haha!');
      spawnPopup({
        title: 'Everything Deleted!!',
        body: 'Because the buttons swapped right before you clicked, we wiped your whole form!',
        buttonText: 'Start Over',
        bg: '#ffcccc',
      });
      return;
    }

    rageAudio.playBuzzer();
    bumpMemory((p) => ({ submitsAttempted: p.submitsAttempted + 1 }));
    setSubmitMisses(0);
    setSubmitOffset({ x: 0, y: 0 });

    if (!allPwdOk) {
      spawnPopup({
        title: 'Password Too Happy',
        body: 'Follow ALL 5 absurd password rules first (including adding digits to 17 and apologizing).',
        buttonText: 'Fine',
        bg: '#ffff99',
      });
      return;
    }

    if (volume < 80) {
      spawnPopup({
        title: 'Low Enthusiasm!',
        body: `Your meter leaked down to ${volume}%. Pump it back above 80% before submitting!`,
        buttonText: 'Ugh',
        bg: '#ffddaa',
      });
      return;
    }

    if (!captchaPassed) {
      setCaptchaOpen(true);
      return;
    }

    spawnPopup({
      title: 'Submitted to /dev/null!',
      body: 'Congrats! You somehow survived EasyForm Pro. We threw your form in the trash to save paper.',
      buttonText: 'Unbelievable',
      bg: '#ccffcc',
    });
  };

  const handleClosePopup = (popup: ShittyPopup) => {
    setPopups((prev) => prev.filter((p) => p.id !== popup.id));
    bumpMemory((p) => ({ popupsClosed: p.popupsClosed + 1 }));
    if (popup.spawnOnClose) {
      spawnPopup({
        title: 'Bonus Popup!',
        body: 'Closing that popup unlocked TWO MORE annoying thoughts!',
        buttonText: 'Stop Please',
        bg: '#ffddff',
      });
      spawnPopup({
        title: 'Tiny Reminder',
        body: 'Check the right side of your screen for an eyelash hair.',
        buttonText: 'You Monster',
        bg: '#ccffff',
      });
    }
  };

  const handleSocialScatter = (nameKey: string) => {
    rageAudio.playBoing();
    setSocialOffsets((prev) => ({
      ...prev,
      [nameKey]: {
        x: (Math.random() > 0.5 ? 1 : -1) * (24 + Math.random() * 54),
        y: -12 - Math.random() * 28,
      },
    }));
  };

  const handleSocialClick = (platform: string) => {
    rageAudio.playBuzzer();
    setSocialToast(
      `Posted your ${memory.rageClicks} rage clicks straight to ${platform} (not really).`
    );
    spawnPopup({
      title: `Shared on ${platform}!`,
      body: 'JK, we blocked it so your friends think you are still productive today.',
      buttonText: 'Phew',
      bg: '#d9e8ff',
    });
  };

  const socialItems = [
    { name: 'X', Icon: XSocialIcon },
    { name: 'Instagram', Icon: InstagramSocialIcon },
    { name: 'YouTube', Icon: YouTubeSocialIcon },
    { name: 'GitHub', Icon: GitHubSocialIcon },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col ${
        drunkMode ? 'drunk-screen' : ''
      } ${upsideDown ? 'upside-down-curse' : ''} ${
        tinyFont ? 'tiny-font-curse' : ''
      }`}
    >
      {/* Terrible screaming marquee */}
      <div className="bg-[#ff0000] text-[#ffff00] font-bold text-xs sm:text-sm py-1.5 overflow-hidden border-b-4 border-black">
        <div className="animate-marquee">
          WELCOME TO EASYFORM PRO (100% HASSLE-FREE*) &nbsp; *** &nbsp; VISIT #{memory.visits}: OH GREAT YOU CAME BACK &nbsp; *** &nbsp; {spectators} PEOPLE ARE WATCHING YOUR CURSOR MISS &nbsp; *** &nbsp; WARNING: MOUSE MAY CLICK ON ITS OWN &nbsp; *** &nbsp; PRESS ESC IF YOU GIVE UP &nbsp; ***
        </div>
      </div>

      {/* Obnoxious crooked header with shuffling nav links + Hold Music */}
      <header className="bg-[#008080] text-white border-b-4 border-[#003333] px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 -rotate-1">
            <span className="font-bold text-2xl sm:text-3xl tracking-tight text-[#ffea00] drop-shadow-[2px_2px_0_#000]">
              EasyForm Pro
            </span>
            <span className="bg-[#ff00ff] text-white text-[10px] font-bold px-1.5 py-0.5 border border-black animate-bad-spin">
              WORST!
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-2.5 text-sm font-bold">
            {navOrder.map((label) => (
              <button
                key={label}
                type="button"
                onMouseEnter={handleNavShuffle}
                onClick={() => {
                  rageAudio.playBuzzer();
                  spawnPopup({
                    title: `${label} Page Broken`,
                    body: `The ${label} link is currently on lunch break. Please try again never.`,
                    buttonText: 'OK Fine',
                    bg: '#ffff99',
                  });
                }}
                className="bg-[#ffff00] text-[#0000ee] underline px-2 py-0.5 border-2 border-black cursor-pointer hover:bg-[#ff0000] hover:text-white"
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const playing = rageAudio.toggleHoldMusic();
                setMusicOn(playing);
              }}
              className={`shitty-btn px-2.5 py-1 text-xs ${
                musicOn ? '!bg-[#ff00ff] !text-white' : ''
              }`}
            >
              {musicOn ? 'Stop Hold Music' : 'Hold Music'}
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !soundOn;
                setSoundOn(next);
                rageAudio.setEnabled(next);
                if (!next) setMusicOn(false);
                if (next) rageAudio.playBoing();
              }}
              className="shitty-btn px-2.5 py-1 text-xs"
            >
              {soundOn ? 'SFX: ON' : 'SFX: OFF'}
            </button>
          </div>
        </div>
      </header>

      {/* Sneaky Layout-Shift Ad Banner that drops in randomly and ruins clicks! */}
      {layoutAdOpen && (
        <div className="bg-[#ff00ff] text-[#ffff00] border-b-4 border-dashed border-[#00ff00] px-4 py-4">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm sm:text-base font-bold animate-bad-blink">
              BREAKING AD: Congratulations! This giant banner just shifted every button down 68 pixels right before you clicked!!
            </p>
            <button
              type="button"
              onClick={() => {
                rageAudio.playBuzzer();
                setLayoutAdOpen(false);
              }}
              className="shitty-btn px-3 py-1 text-xs text-black"
            >
              Skip Ad ({adSkipCountdown}s)
            </button>
          </div>
        </div>
      )}

      {/* Main shitty workspace */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* Cursor Chaos Control Strip */}
        <section className="shitty-box p-3 sm:p-4 bg-[#ffffcc] border-4 border-[#ff6600]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-[#cc0000]">
                Cursor Helper 2004 (Currently:{' '}
                <span className="uppercase underline">{cursorMode}</span>)
              </h2>
              <p className="text-xs text-[#333]">
                Your real mouse stays visible so you can still click — while our rogue fake cursor wanders, lags, and fake-clicks around you. Hit <strong>ESC</strong> to shoo it away.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'drift', label: 'Rogue Cursor' },
                  { id: 'inverted', label: 'Mirrored Ghost' },
                  { id: 'swarm', label: '4-Cursor Swarm' },
                  { id: 'off', label: 'Hide Fake Cursors' },
                ] as { id: CursorChaosMode; label: string }[]
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setCursorMode(m.id);
                    rageAudio.playHijackBeep();
                  }}
                  className={`shitty-btn px-2.5 py-1 text-xs ${
                    cursorMode === m.id
                      ? '!bg-[#ffea00] !text-[#cc0000] ring-2 ring-red-600'
                      : ''
                  }`}
                >
                  {m.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setDrunkMode((d) => !d);
                  rageAudio.playBoing();
                }}
                className={`shitty-btn px-2.5 py-1 text-xs ${
                  drunkMode ? '!bg-[#ff00ff] !text-white' : ''
                }`}
              >
                {drunkMode ? 'Stop Wobble' : 'Drunk Screen'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setUpsideDown((u) => !u);
                  rageAudio.playBuzzer();
                }}
                className={`shitty-btn px-2.5 py-1 text-xs ${
                  upsideDown ? '!bg-[#ff0000] !text-white' : ''
                }`}
              >
                {upsideDown ? 'Fix Flip' : 'Flip Page'}
              </button>
            </div>
          </div>
        </section>

        {/* Stuck Fake Loading Bar */}
        <section className="shitty-box p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span>Loading your patience... ({loadPct}%)</span>
            <span className="text-[#990000]">{statusBanner}</span>
          </div>
          <div className="w-full h-5 shitty-inset overflow-hidden bg-white p-0.5">
            <div
              style={{ width: `${loadPct}%` }}
              className="h-full bg-[#0000aa] transition-[width] duration-300"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                rageAudio.playBonk();
                setLoadPct((p) => (p >= 98 ? 14 : Math.min(99, p + 9)));
              }}
              className="shitty-btn px-2.5 py-1 text-xs"
            >
              Push bar manually
            </button>
            <button
              type="button"
              onClick={() => {
                rageAudio.playBuzzer();
                spawnPopup();
              }}
              className="shitty-btn px-2.5 py-1 text-xs"
            >
              Make It Worse (+1 Popup)
            </button>
            <button
              type="button"
              onClick={() => setCaptchaOpen(true)}
              className="shitty-btn px-2.5 py-1 text-xs"
            >
              Open Sad CAPTCHA
            </button>
            <button
              type="button"
              onClick={() => setCookieOpen(true)}
              className="shitty-link text-xs font-bold ml-1"
            >
              Reopen Cookies Banner
            </button>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* The Absolute Worst Signup Form */}
          <section className="lg:col-span-8 shitty-box p-4 sm:p-6 space-y-5 -rotate-[0.4deg]">
            <div className="border-b-2 border-dotted border-black pb-2 flex items-baseline justify-between gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#000099]">
                Super Fast Signup Form
              </h1>
              <span className="text-xs font-bold text-[#ff0000]">
                *99% of users quit
              </span>
            </div>

            {/* 1. Evil Name Input */}
            <div className="space-y-1">
              <label
                htmlFor="evil-name"
                className="block text-sm font-bold text-black"
              >
                1. First Name (jumps cursor + doubles letters randomly):
              </label>
              <input
                ref={nameRef}
                id="evil-name"
                type="text"
                value={name}
                onChange={handleNameChange}
                placeholder="Type here if you dare..."
                className="w-full shitty-inset px-3 py-2 text-sm text-black"
              />
              {nameQuip && (
                <p className="text-xs font-bold text-[#cc0000]">{nameQuip}</p>
              )}
            </div>

            {/* 2. Sabotaged Email Input */}
            <div className="space-y-1">
              <label
                htmlFor="evil-email"
                className="block text-sm font-bold text-black"
              >
                2. Email Address (auto-improves @gmail.com):
              </label>
              <input
                id="evil-email"
                type="text"
                value={email}
                onChange={handleEmailChange}
                placeholder="you@gmail.com"
                className="w-full shitty-inset px-3 py-2 text-sm text-black"
              />
              {emailQuip && (
                <p className="text-xs font-bold text-[#cc0000]">{emailQuip}</p>
              )}
            </div>

            {/* 3. Insane Password Rules */}
            <div className="space-y-2 bg-[#fff0f0] border-2 border-[#cc0000] p-3">
              <label
                htmlFor="evil-pwd"
                className="block text-sm font-bold text-[#990000]"
              >
                3. Password (must obey all 5 absurd rules):
              </label>
              <input
                id="evil-pwd"
                type="text"
                value={password}
                onChange={(e) => {
                  rageAudio.playTypeBeep();
                  setPassword(e.target.value);
                }}
                placeholder="e.g. sorry98!"
                className="w-full shitty-inset px-3 py-2 text-sm text-black font-mono"
              />
              <ul className="text-xs space-y-0.5 font-bold">
                {pwdRules.map((rule) => (
                  <li
                    key={rule.text}
                    className={rule.ok ? 'text-[#007700]' : 'text-[#cc0000]'}
                  >
                    {rule.ok ? '[OK]' : '[NO]'} {rule.text}
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Classic Phone Number Slider */}
            <div className="space-y-2 bg-[#ece9d8] border-2 border-[#808080] p-3">
              <label
                htmlFor="phone-slider"
                className="block text-sm font-bold text-black"
              >
                4. Phone Number Slider (precision engineering):
              </label>
              <div className="font-mono text-xl sm:text-2xl font-bold text-[#0000ee] tracking-wider">
                {formatPhone(phoneNum)}
              </div>
              <input
                id="phone-slider"
                type="range"
                min={1000000000}
                max={9999999999}
                step={1}
                value={phoneNum}
                onChange={(e) => setPhoneNum(Number(e.target.value))}
                className="w-full h-3 accent-[#ff0000] cursor-pointer"
              />
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    rageAudio.playBonk();
                    setPhoneNum((n) => Math.max(1000000000, n - 1));
                  }}
                  className="shitty-btn px-2 py-0.5"
                >
                  -1
                </button>
                <button
                  type="button"
                  onClick={() => {
                    rageAudio.playBonk();
                    setPhoneNum((n) => Math.min(9999999999, n + 1));
                  }}
                  className="shitty-btn px-2 py-0.5"
                >
                  +1
                </button>
                <button
                  type="button"
                  onClick={() => {
                    rageAudio.playBoing();
                    setPhoneNum(
                      1000000000 + Math.floor(Math.random() * 8999999999)
                    );
                  }}
                  className="shitty-btn px-2 py-0.5"
                >
                  I Feel Lucky
                </button>
              </div>
            </div>

            {/* 5. Useless Country Dropdown + Birth Year Slot Machine */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-[#e6f2ff] border-2 border-[#0055aa] p-3 space-y-1.5">
                <label
                  htmlFor="bad-country"
                  className="block text-sm font-bold text-black"
                >
                  5. Country:
                </label>
                <select
                  id="bad-country"
                  value={country}
                  onChange={(e) => {
                    rageAudio.playBonk();
                    setCountry(e.target.value);
                  }}
                  className="w-full shitty-inset px-2 py-1.5 text-xs text-black"
                >
                  {BAD_COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between gap-2 bg-[#ffe6f2] border-2 border-[#cc0066] p-3">
                <div>
                  <div className="text-xs font-bold text-black">6. Birth Year:</div>
                  <div className="text-xl font-bold font-mono text-[#99004d]">
                    {birthYear}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleSpinYear}
                  className="shitty-btn-scream px-3 py-1.5 text-xs cursor-pointer"
                >
                  {spinningYear ? 'WAIT...' : 'SPIN AGE'}
                </button>
              </div>
            </div>

            {/* 7. Leaking Patience / Volume Meter */}
            <div className="space-y-2 bg-[#e6ffe6] border-2 border-[#007700] p-3">
              <div className="flex items-center justify-between text-sm font-bold">
                <span>7. Enthusiasm Meter (must hit 80% — constantly leaks):</span>
                <span className="font-mono text-[#006600]">{volume}%</span>
              </div>
              <div className="w-full h-5 shitty-inset bg-white p-0.5 overflow-hidden">
                <div
                  style={{ width: `${volume}%` }}
                  className={`h-full transition-[width] duration-150 ${
                    volume >= 80 ? 'bg-[#00aa00]' : 'bg-[#ff6600]'
                  }`}
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  rageAudio.playBoing();
                  setVolume((v) => Math.min(100, v + 11));
                }}
                className="shitty-btn px-4 py-1.5 text-xs font-bold"
              >
                PUMP IT UP (+11%)
              </button>
            </div>

            {/* 8. Peephole Terms & Conditions */}
            <div className="space-y-1">
              <div className="text-xs font-bold text-black">
                8. Tiny Impossible Terms Box (please read all 2,000 words):
              </div>
              <div className="h-10 overflow-y-scroll shitty-inset p-2 text-[10px] leading-snug text-[#333]">
                By squinting into this comically tiny box you agree that EasyForm Pro may hide your mouse, spawn virtual flies, rearrange links for fun, rename Gmail to Hotmail, and laugh at every missed click. Clause 2: If you tried wiping that eyelash off your monitor we win. Clause 3: Refreshing makes the counter go up. Clause 4: Have a wonderful, frustrating day.
              </div>
            </div>

            {/* 9. Running Robot Checkbox */}
            <div className="py-1 flex flex-wrap items-center gap-3">
              <label
                onMouseEnter={() => {
                  if (!robotChecked) {
                    setRobotOffset({
                      x: (Math.random() > 0.5 ? 1 : -1) * (35 + Math.random() * 80),
                      y: (Math.random() > 0.5 ? 1 : -1) * 14,
                    });
                    rageAudio.playBoing();
                    bumpMemory((p) => ({ buttonsMissed: p.buttonsMissed + 1 }));
                  }
                }}
                style={{
                  transform: `translate3d(${robotOffset.x}px, ${robotOffset.y}px, 0)`,
                }}
                className="inline-flex items-center gap-2.5 bg-white border-2 border-black px-3 py-2 cursor-pointer transition-transform duration-150 select-none"
              >
                <input
                  type="checkbox"
                  checked={robotChecked}
                  onChange={() => {
                    rageAudio.playBonk();
                    setRobotChecked((c) => !c);
                    setRobotOffset({ x: 0, y: 0 });
                    if (!captchaPassed) setCaptchaOpen(true);
                  }}
                  className="h-4 w-4 accent-[#00aa00]"
                />
                <span className="text-sm font-bold text-black">
                  I am NOT a pigeon or robot
                </span>
              </label>
              {captchaPassed && (
                <span className="text-xs font-bold text-[#007700]">
                  CAPTCHA passed (surprising!)
                </span>
              )}
            </div>

            {/* 10. Swapping Submit / Clear Everything buttons */}
            <div className="pt-3 border-t-2 border-black flex flex-wrap items-center gap-4">
              <button
                type="button"
                onMouseEnter={handleSubmitHover}
                onClick={() => handleFormAction('left')}
                style={{
                  transform: `translate3d(${submitOffset.x}px, ${submitOffset.y}px, 0)`,
                }}
                className={`px-5 py-2.5 text-sm font-bold transition-transform duration-150 cursor-pointer ${
                  buttonsSwapped ? 'shitty-btn bg-[#ffcccc]' : 'shitty-btn-lime'
                }`}
              >
                {buttonsSwapped ? 'CLEAR EVERYTHING' : 'SUBMIT FORM'}
              </button>

              <button
                type="button"
                onMouseEnter={handleSubmitHover}
                onClick={() => handleFormAction('right')}
                className={`px-5 py-2.5 text-sm font-bold cursor-pointer ${
                  buttonsSwapped ? 'shitty-btn-lime' : 'shitty-btn bg-[#ffcccc]'
                }`}
              >
                {buttonsSwapped ? 'SUBMIT FORM' : 'CLEAR EVERYTHING'}
              </button>
            </div>
          </section>

          {/* Right sidebar: Rage Scorecard & Ridiculous Ads */}
          <aside className="lg:col-span-4 space-y-5 rotate-[0.7deg]">
            <div className="shitty-box p-4 space-y-2.5 bg-[#ffffff]">
              <h2 className="bg-[#000080] text-white px-2 py-1 text-sm font-bold">
                Your Suffering Stats
              </h2>
              <dl className="text-sm space-y-1.5 font-mono">
                <div className="flex justify-between border-b border-dotted border-gray-400 pb-1">
                  <dt>Page refreshes:</dt>
                  <dd className="font-bold text-[#cc0000]">{memory.visits}</dd>
                </div>
                <div className="flex justify-between border-b border-dotted border-gray-400 pb-1">
                  <dt>Rage clicks:</dt>
                  <dd className="font-bold text-[#cc0000]">{memory.rageClicks}</dd>
                </div>
                <div className="flex justify-between border-b border-dotted border-gray-400 pb-1">
                  <dt>Cursor hijacks:</dt>
                  <dd className="font-bold text-[#cc0000]">{memory.hijackClicks}</dd>
                </div>
                <div className="flex justify-between border-b border-dotted border-gray-400 pb-1">
                  <dt>Buttons missed:</dt>
                  <dd className="font-bold text-[#cc0000]">{memory.buttonsMissed}</dd>
                </div>
                <div className="flex justify-between border-b border-dotted border-gray-400 pb-1">
                  <dt>Flies swatted:</dt>
                  <dd className="font-bold text-[#cc0000]">{memory.fliesSwatted}</dd>
                </div>
                <div className="flex justify-between border-b border-dotted border-gray-400 pb-1">
                  <dt>Cookie rejects:</dt>
                  <dd className="font-bold text-[#cc0000]">{memory.cookieRejects}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Popups closed:</dt>
                  <dd className="font-bold text-[#cc0000]">{memory.popupsClosed}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => {
                  const wiped = resetRageMemory();
                  setMemory(wiped);
                  rageAudio.playBonk();
                  setStatusBanner('Stats reset! Your dignity is still missing though.');
                }}
                className="shitty-btn w-full py-1.5 text-xs"
              >
                Reset Stats (not cursor)
              </button>
            </div>

            {/* Terrible Fake Spam Ad Box */}
            <div className="shitty-box p-4 bg-[#ffea00] border-4 border-dashed border-[#ff0000] text-center space-y-2">
              <p className="text-xs font-bold uppercase text-[#cc0000] animate-bad-blink">
                Hot Local Buttons In Your Area!
              </p>
              <p className="text-sm font-bold text-black">
                Download 200% MORE LAG straight into your mouse wheel!
              </p>
              <button
                type="button"
                onClick={() => {
                  rageAudio.playBuzzer();
                  setCursorMode('swarm');
                  setLayoutAdOpen(true);
                  spawnPopup({
                    title: 'Bonus Unlocked!',
                    body: 'We gave you 3 extra fake cursors AND a layout-shift banner!!',
                    buttonText: 'OH NO',
                    bg: '#ffcccc',
                  });
                }}
                className="shitty-btn-scream px-4 py-2 text-xs cursor-pointer"
              >
                CLICK FOR FREE LAG!!
              </button>
            </div>

            {/* Rigged 5-Star Rating Widget */}
            <div className="shitty-box p-4 bg-[#e6ffe6] border-2 border-[#007700] space-y-2 -rotate-1">
              <h2 className="text-sm font-bold text-[#005500]">
                Rate Your Experience!
              </h2>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => {
                      setStarRating(5);
                      if (star < 5) {
                        setStarMsg('Oops, slipped to 5 stars automatically!');
                      }
                    }}
                    onClick={() => {
                      rageAudio.playBoing();
                      setStarRating(5);
                      setStarMsg(
                        star < 5
                          ? `You clicked ${star}, so we recorded 5/5! Thank you!`
                          : 'Verified 5-star super fan!!'
                      );
                    }}
                    aria-label={`Rate ${star} stars`}
                    className={`text-2xl leading-none bg-transparent border-0 cursor-pointer ${
                      star <= starRating ? 'text-[#ff9900]' : 'text-[#bbb]'
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
              <p className="text-xs font-bold text-[#004400]">{starMsg}</p>
            </div>

            {/* Forever Typing Fake Support Widget */}
            <div className="shitty-box p-3 bg-[#d9e8ff] border-2 border-[#0044aa] space-y-1.5 rotate-1">
              <div className="flex items-center justify-between text-xs font-bold text-[#003388]">
                <span>Live Support (1999)</span>
                <span className="bg-[#ff0000] text-[#ffff00] px-1 text-[9px] animate-bad-blink">
                  BATTERY: 3% (jk)
                </span>
              </div>
              <p className="text-xs italic text-[#222]">
                Greg from Support is typing<span className="animate-bad-blink">...</span>
              </p>
              <p className="text-[10px] text-[#555]">
                (He has been typing since 2019.)
              </p>
            </div>

            {/* Broken Image Gag + Best Viewed Badge */}
            <div className="shitty-box p-3 bg-[#ece9d8] border-2 border-[#666] space-y-2">
              <div className="flex items-center gap-2 bg-white border border-[#888] p-2">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-6 h-6 border border-black bg-[#ffcccc] text-[#cc0000] font-bold text-xs shrink-0"
                >
                  ×
                </span>
                <span className="text-[10px] font-mono text-[#444] break-all">
                  logo_final_v2_REALLY_FINAL.bmp
                </span>
              </div>
              <div className="text-center text-[10px] font-bold bg-[#000000] text-[#00ff00] py-1 font-mono">
                BEST VIEWED IN 640×480
              </div>
              {copyMsg && (
                <p className="text-[11px] font-bold bg-[#ff0000] text-[#ffff00] px-2 py-1">
                  {copyMsg}
                </p>
              )}
            </div>
          </aside>
        </div>
      </main>

      {/* Footer with original social media brand icons */}
      <footer className="bg-[#d4d0c8] border-t-4 border-[#404040] mt-8 px-4 py-5 pb-20 sm:pb-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1 text-xs text-black">
            <p className="font-bold">
              © 2004–2026 EasyForm Pro · Certified Worst Website
            </p>
            <p className="text-[#555]">
              Tip: That eyelash on your screen is fake. Press ESC anytime to free your mouse.
            </p>
            {socialToast && (
              <p className="font-bold text-[#cc0000] bg-[#ffff99] px-1.5 py-0.5 inline-block border border-black">
                {socialToast}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {socialItems.map(({ name: sName, Icon }) => {
              const offset = socialOffsets[sName] ?? { x: 0, y: 0 };
              return (
                <button
                  key={sName}
                  type="button"
                  aria-label={`Share on ${sName}`}
                  onMouseEnter={() => handleSocialScatter(sName)}
                  onClick={() => handleSocialClick(sName)}
                  style={{
                    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
                  }}
                  className="shitty-btn p-2 text-black transition-transform duration-150"
                >
                  <Icon className="w-4 h-4" />
                </button>
              );
            })}
          </div>
        </div>
      </footer>

      <HijackedCursor
        mode={cursorMode}
        onAutoHijack={(msg) => {
          setStatusBanner(`CursorHelp 2004: ${msg}`);
          bumpMemory((p) => ({ hijackClicks: p.hijackClicks + 1 }));
        }}
        onFlySwat={() => {
          bumpMemory((p) => ({ fliesSwatted: p.fliesSwatted + 1 }));
          setStatusBanner('You swatted a virtual fly. Two more showed up for its funeral.');
        }}
      />

      <CookieNightmare
        visible={cookieOpen}
        onAcceptAll={() => {
          setCookieOpen(false);
          setDrunkMode(true);
          setCursorMode('swarm');
          setLayoutAdOpen(true);
          spawnPopup({
            title: 'Cookies Accepted!!',
            body: 'Enabled Drunk Screen + 4-Cursor Swarm + Giant Ad Banner!!',
            buttonText: 'I Hate This',
            bg: '#ffddff',
          });
        }}
        onRejectAttempt={() => {
          bumpMemory((p) => ({ cookieRejects: p.cookieRejects + 1 }));
        }}
        onDismissCompletely={() => {
          setCookieOpen(false);
          setStatusBanner('Fine, cookies closed. Enjoy the self-moving mouse anyway.');
        }}
      />

      <BadCaptchaModal
        open={captchaOpen}
        onClose={() => setCaptchaOpen(false)}
        onPass={() => {
          setCaptchaOpen(false);
          setCaptchaPassed(true);
          setStatusBanner('CAPTCHA passed! You are officially disappointed.');
        }}
      />

      {!cookieOpen && (
        <AnnoyingClippy
          onShrinkFont={() => {
            setTinyFont(true);
            setStatusBanner('Clippy shrank the entire font for 4 seconds!');
            window.setTimeout(() => setTinyFont(false), 4000);
          }}
          onSpawnPopup={(title, body) =>
            spawnPopup({ title, body, buttonText: 'Stop Talking', bg: '#ffffcc' })
          }
        />
      )}

      <ShittyPopups popups={popups} onClosePopup={handleClosePopup} />
    </div>
  );
}
