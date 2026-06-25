import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Content } from "@prismicio/client";

type SavedJob = Content.PostpageDocument;

type SavedJobsState = {
  saved: SavedJob[];
  toggle: (job: SavedJob) => void;
  isSaved: (id: string) => boolean;
};

export const useSavedJobs = create<SavedJobsState>()(
  persist(
    (set, get) => ({
      saved: [],
      toggle: (job) =>
        set((state) => {
          const exists = state.saved.some((j) => j.id === job.id);
          return {
            saved: exists
              ? state.saved.filter((j) => j.id !== job.id)
              : [...state.saved, job],
          };
        }),
      isSaved: (id) => get().saved.some((j) => j.id === id),
    }),
    { name: "saved-jobs" },
  ),
);
