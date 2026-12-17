import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";

const KEY = "acs104-memory-v1";
const EXAM_DRAFT_SESSION = "acs104-exam-draft";

type Store = Record<string, unknown>;

let cache: Store | null = null;

function readStore(): Store {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? (JSON.parse(raw) as Store) : {};
  } catch {
    cache = {};
  }
  return cache ?? {};
}

function writeStore(next: Store): void {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode or a full disk should not crash the study session */
  }
}

export function loadMemory<T>(key: string): T | null {
  const value = readStore()[key];
  return value === undefined ? null : (value as T);
}

export function saveMemory(key: string, value: unknown): void {
  writeStore({ ...readStore(), [key]: value });
}

export function resetMemoryCache(): void {
  cache = null;
}

export function clearMemory(key: string): void {
  const next = { ...readStore() };
  delete next[key];
  writeStore(next);
}

/** One-time move of an in-progress paper from the old per-tab store. */
export function migrateSessionDraft<T>(key: string): T | null {
  const existing = loadMemory<T>(key);
  if (existing) return existing;
  try {
    const raw = window.sessionStorage.getItem(EXAM_DRAFT_SESSION);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as T;
    saveMemory(key, parsed);
    window.sessionStorage.removeItem(EXAM_DRAFT_SESSION);
    return parsed;
  } catch {
    return null;
  }
}

export function useMemory<T>(key: string, fallback: T): [T, Dispatch<SetStateAction<T>>] {
  const [state, setState] = useState<T>(() => loadMemory<T>(key) ?? fallback);
  const keyRef = useRef(key);
  const fallbackRef = useRef(fallback);
  fallbackRef.current = fallback;

  useEffect(() => {
    if (keyRef.current !== key) {
      keyRef.current = key;
      setState(loadMemory<T>(key) ?? fallbackRef.current);
      return;
    }
    saveMemory(key, state);
  }, [key, state]);

  return [state, setState];
}
