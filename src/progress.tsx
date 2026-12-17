import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Progress, ProgressSettings } from "./types";
import { applyResult, loadProgress, saveProgress } from "./lib/storage";

type ProgressApi = {
  progress: Progress;
  record: (id: string, fraction: number) => void;
  addExam: (exam: Progress["exams"][number]) => void;
  markLearned: (id: string) => void;
  updateSettings: (patch: Partial<ProgressSettings>) => void;
};

const ProgressContext = createContext<ProgressApi | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", progress.settings.theme === "dark");
  }, [progress.settings.theme]);

  const api = useMemo<ProgressApi>(
    () => ({
      progress,
      record: (id, fraction) => setProgress((current) => applyResult(current, id, fraction)),
      addExam: (exam) => setProgress((current) => ({ ...current, exams: [exam, ...current.exams].slice(0, 30) })),
      markLearned: (id) =>
        setProgress((current) =>
          current.learnedIds.includes(id) ? current : { ...current, learnedIds: [...current.learnedIds, id] }
        ),
      updateSettings: (patch) =>
        setProgress((current) => ({ ...current, settings: { ...current.settings, ...patch } })),
    }),
    [progress]
  );

  return <ProgressContext.Provider value={api}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressApi {
  const value = useContext(ProgressContext);
  if (!value) throw new Error("useProgress must be used inside ProgressProvider");
  return value;
}
