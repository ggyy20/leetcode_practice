import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Language } from "@/data/types";

interface PanelVisibility {
  approach: boolean;
  code: boolean;
}

interface LearningState {
  learned: number[];
  panelVisibility: Record<number, PanelVisibility>;
  drafts: Record<number, Partial<Record<Language, string>>>;

  toggleLearned: (id: number) => void;
  isLearned: (id: number) => boolean;

  togglePanel: (id: number, panel: keyof PanelVisibility) => void;
  getPanelVisibility: (id: number) => PanelVisibility;

  setDraft: (id: number, lang: Language, code: string) => void;
  getDraft: (id: number, lang: Language) => string | undefined;
}

const defaultPanel: PanelVisibility = { approach: true, code: true };

export const useLearningStore = create<LearningState>()(
  persist(
    (set, get) => ({
      learned: [],
      panelVisibility: {},
      drafts: {},

      toggleLearned: (id) =>
        set((s) =>
          s.learned.includes(id)
            ? { learned: s.learned.filter((x) => x !== id) }
            : { learned: [...s.learned, id] },
        ),
      isLearned: (id) => get().learned.includes(id),

      togglePanel: (id, panel) =>
        set((s) => {
          const cur = s.panelVisibility[id] ?? defaultPanel;
          return {
            panelVisibility: {
              ...s.panelVisibility,
              [id]: { ...cur, [panel]: !cur[panel] },
            },
          };
        }),
      getPanelVisibility: (id) => get().panelVisibility[id] ?? defaultPanel,

      setDraft: (id, lang, code) =>
        set((s) => ({
          drafts: {
            ...s.drafts,
            [id]: { ...(s.drafts[id] ?? {}), [lang]: code },
          },
        })),
      getDraft: (id, lang) => get().drafts[id]?.[lang],
    }),
    { name: "hot100-learning" },
  ),
);
