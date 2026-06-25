"use client";

import { useEffect, useState } from "react";
import { useSavedJobs } from "@/stores/savedJobs";
import { useCandidatures } from "@/stores/candidatures";
import Job from "@/composants/layout/job";
import Candidature from "@/composants/layout/candidature";

export default function ProfilPage() {
  const saved = useSavedJobs((state) => state.saved);
  const prune = useSavedJobs((state) => state.prune);
  const candidatures = useCandidatures((state) => state.candidatures);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;

    const ids = useSavedJobs.getState().saved.map((job) => job.id);
    if (ids.length === 0) return;

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/posts/check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ids }),
        });
        if (!res.ok) return;
        const { existingIds } = await res.json();
        if (!cancelled) prune(existingIds);
      } catch {}
    })();

    return () => {
      cancelled = true;
    };
  }, [mounted, prune]);

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-semibold tracking-tight text-[#1a2238]">
        Bienvenue
      </h1>
      <div className="mt-3 h-0.5 w-full bg-gradient-to-r from-[#2196f3] via-[#2196f3]/70 to-[#2196f3]/10" />

      <h2 className="mt-8 text-lg font-semibold text-[#2196f3]">
        Offres enregistrées
      </h2>

      {mounted && saved.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((post) => (
            <Job key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">
          {mounted ? "Aucune offre enregistrée pour le moment." : ""}
        </p>
      )}

      <h2 className="mt-12 text-lg font-semibold text-[#2196f3]">
        Historique des candidatures
      </h2>

      {mounted && candidatures.length > 0 ? (
        <div className="mt-4">
          {candidatures.map((post) => (
            <Candidature key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">
          {mounted ? "Aucune candidature envoyée pour le moment." : ""}
        </p>
      )}
    </main>
  );
}
