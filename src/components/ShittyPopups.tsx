import { rageAudio } from '../lib/audio';

export interface ShittyPopup {
  id: number;
  title: string;
  body: string;
  buttonText: string;
  x: number;
  y: number;
  bg: string;
  spawnOnClose?: boolean;
}

interface ShittyPopupsProps {
  popups: ShittyPopup[];
  onClosePopup: (popup: ShittyPopup) => void;
}

export function ShittyPopups({ popups, onClosePopup }: ShittyPopupsProps) {
  if (popups.length === 0) return null;

  return (
    <>
      {popups.map((popup, idx) => (
        <div
          key={popup.id}
          style={{
            left: `min(${popup.x}px, calc(100vw - 310px))`,
            top: `min(${popup.y}px, calc(100vh - 200px))`,
            backgroundColor: popup.bg,
            zIndex: 60 + idx,
          }}
          className="fixed w-[295px] shitty-box p-1 animate-jiggle"
        >
          <div className="bg-[#0000aa] text-white px-2 py-1 flex items-center justify-between gap-2 text-xs font-bold">
            <span className="truncate">{popup.title}</span>
            <button
              type="button"
              onClick={() => {
                rageAudio.playBonk();
                onClosePopup(popup);
              }}
              className="shitty-btn px-1.5 py-0 text-[10px] leading-tight text-black"
            >
              X
            </button>
          </div>
          <div className="p-3 space-y-3 text-sm text-black">
            <p className="font-bold leading-snug">{popup.body}</p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  rageAudio.playBoing();
                  onClosePopup(popup);
                }}
                className="shitty-btn px-3 py-1 text-xs"
              >
                {popup.buttonText}
              </button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
