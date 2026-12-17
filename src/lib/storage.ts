import type { Progress, ProgressSettings } from "../types";

const KEY = "acs104-prep-v1";

export const defaultSettings = (): ProgressSettings => ({
  theme: "light",
  timerMinutes: 120,
  timerEnabled: true,
});

export function emptyProgress(): Progress {
  return {
    stats: {},
    mistakeIds: [],
    exams: [],
    learnedIds: [],
    settings: defaultSettings(),
  };
}

function resolveTimerMinutes(settings: Partial<ProgressSettings>): number {
  const minutes = Number(settings.timerMinutes);
  if (settings.timerCustom === true && minutes > 0) return minutes;
  // 90 was the placeholder default before the paper's 120 minutes was confirmed.
  if (!(minutes > 0) || minutes === 90) return 120;
  return minutes;
}

function systemTheme(): "light" | "dark" {
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function loadProgress(): Progress {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) {
      return { ...emptyProgress(), settings: { ...defaultSettings(), theme: systemTheme() } };
    }
    const parsed = JSON.parse(raw) as Partial<Progress>;
    const settings = parsed.settings ?? defaultSettings();
    return {
      stats: parsed.stats && typeof parsed.stats === "object" ? parsed.stats : {},
      mistakeIds: Array.isArray(parsed.mistakeIds) ? parsed.mistakeIds.filter((id) => typeof id === "string") : [],
      exams: Array.isArray(parsed.exams) ? parsed.exams : [],
      learnedIds: Array.isArray(parsed.learnedIds) ? parsed.learnedIds.filter((id) => typeof id === "string") : [],
      settings: {
        theme: settings.theme === "dark" ? "dark" : "light",
        timerMinutes: resolveTimerMinutes(settings),
        timerCustom: settings.timerCustom === true,
        timerEnabled: settings.timerEnabled !== false,
      },
    };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress: Progress): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    /* private mode or a full disk should not crash the study session */
  }
}

export function applyResult(progress: Progress, id: string, fraction: number): Progress {
  const prev = progress.stats[id] ?? { attempts: 0, correct: 0, streak: 0 };
  const full = fraction === 1;
  const streak = full ? prev.streak + 1 : 0;
  const wasMistake = progress.mistakeIds.includes(id);
  let mistakeIds = progress.mistakeIds.filter((item) => item !== id);
  if (!full || (wasMistake && streak < 2)) mistakeIds = [...mistakeIds, id];
  return {
    ...progress,
    stats: {
      ...progress.stats,
      [id]: {
        attempts: prev.attempts + 1,
        correct: prev.correct + (full ? 1 : 0),
        streak,
      },
    },
    mistakeIds,
  };
}
