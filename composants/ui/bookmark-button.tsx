"use client";

import { useEffect, useState } from "react";
import { Content } from "@prismicio/client";
import { useSavedJobs } from "@/stores/savedJobs";

type BookmarkButtonProps = {
  post: Content.PostpageDocument;
};

const BookmarkButton = ({ post }: BookmarkButtonProps) => {
  const isSaved = useSavedJobs((state) =>
    state.saved.some((job) => job.id === post.id),
  );
  const toggle = useSavedJobs((state) => state.toggle);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const saved = mounted && isSaved;

  return (
    <button
      type="button"
      aria-label={saved ? "Retirer des offres enregistrées" : "Enregistrer l'offre"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(post);
      }}
      className="text-[#1a2238] transition-colors hover:text-[#2196f3]"
    >
      <span
        className="material-symbols-outlined text-[22px] leading-none"
        style={saved ? { fontVariationSettings: "'FILL' 1" } : undefined}
      >
        bookmark
      </span>
    </button>
  );
};

export default BookmarkButton;
