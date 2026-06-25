import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Content } from "@prismicio/client";

type Candidature = Content.PostpageDocument;

type CandidaturesState = {
  candidatures: Candidature[];
  add: (post: Candidature) => void;
};

export const useCandidatures = create<CandidaturesState>()(
  persist(
    (set) => ({
      candidatures: [],
      add: (post) =>
        set((state) =>
          state.candidatures.some((c) => c.id === post.id) ? state : { candidatures: [post, ...state.candidatures] },
        ),
    }),
    { name: "candidatures" },
  ),
);
