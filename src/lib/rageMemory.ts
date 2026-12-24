export interface RageMemory {
  visits: number;
  rageClicks: number;
  buttonsMissed: number;
  popupsClosed: number;
  fliesSwatted: number;
  hijackClicks: number;
  cookieRejects: number;
  submitsAttempted: number;
}

const KEY = 'easyform_rage_memory_v1';

export function loadRageMemory(): RageMemory {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) {
      const fresh: RageMemory = {
        visits: 1,
        rageClicks: 0,
        buttonsMissed: 0,
        popupsClosed: 0,
        fliesSwatted: 0,
        hijackClicks: 0,
        cookieRejects: 0,
        submitsAttempted: 0,
      };
      window.localStorage.setItem(KEY, JSON.stringify(fresh));
      return fresh;
    }
    const parsed = JSON.parse(raw) as Partial<RageMemory>;
    const updated: RageMemory = {
      visits: (parsed.visits ?? 0) + 1,
      rageClicks: parsed.rageClicks ?? 0,
      buttonsMissed: parsed.buttonsMissed ?? 0,
      popupsClosed: parsed.popupsClosed ?? 0,
      fliesSwatted: parsed.fliesSwatted ?? 0,
      hijackClicks: parsed.hijackClicks ?? 0,
      cookieRejects: parsed.cookieRejects ?? 0,
      submitsAttempted: parsed.submitsAttempted ?? 0,
    };
    window.localStorage.setItem(KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return {
      visits: 1,
      rageClicks: 0,
      buttonsMissed: 0,
      popupsClosed: 0,
      fliesSwatted: 0,
      hijackClicks: 0,
      cookieRejects: 0,
      submitsAttempted: 0,
    };
  }
}

export function saveRageMemory(mem: RageMemory): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(mem));
  } catch {
    // Ignore storage quota issues.
  }
}

export function resetRageMemory(): RageMemory {
  const fresh: RageMemory = {
    visits: 1,
    rageClicks: 0,
    buttonsMissed: 0,
    popupsClosed: 0,
    fliesSwatted: 0,
    hijackClicks: 0,
    cookieRejects: 0,
    submitsAttempted: 0,
  };
  saveRageMemory(fresh);
  return fresh;
}
