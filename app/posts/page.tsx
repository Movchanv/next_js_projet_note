import { createClient } from "@/prismicio";
import Job from "@/composants/layout/job";
import Tag from "@/composants/ui/tag";

export default async function PostsPage() {
  const client = createClient();

  const posts = await client.getAllByType("postpage");

  // Tags uniques issus de tous les documents PostPage
  const tags = [...new Set(posts.flatMap((post) => post.tags))].sort();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      {/* En-tête : titre + compteur d'offres */}
      <div className="flex items-end justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight text-[#1a2238]">
          {"Offres d'emploi"}
        </h1>
        <div className="flex items-center gap-2 text-sm font-semibold text-[#2196f3]">
          <span className="material-symbols-outlined text-[20px] leading-none">
            work
          </span>
          <span>{posts.length} offres</span>
        </div>
      </div>
      <div className="mt-3 h-0.5 w-full bg-gradient-to-r from-[#2196f3] via-[#2196f3]/70 to-[#2196f3]/10" />

      {/* Filtres : tags uniques */}
      {tags.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
      )}

      {/* Grille des offres (réutilise le composant Job) */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Job key={post.id} post={post} />
        ))}
      </div>
    </main>
  );
}
