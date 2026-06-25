import { createClient } from "@/prismicio";
import { filter } from "@prismicio/client";
import Job from "@/composants/layout/job";
import ButtonBleu from "@/composants/ui/buttonBleu";
import Pagination from "@/composants/ui/pagination";

const PAGE_SIZE = 6;

export default async function PostsByTagPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { slug } = await params;
  const { page } = await searchParams;
  const tag = decodeURIComponent(slug);
  const currentPage = Math.max(1, Number(page) || 1);

  const client = createClient();

  const response = await client.getByType("postpage", {
    filters: [filter.at("document.tags", [tag])],
    orderings: [
      { field: "document.first_publication_date", direction: "desc" },
    ],
    page: currentPage,
    pageSize: PAGE_SIZE,
  });
  const posts = response.results;

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <ButtonBleu href="/posts">‹ Voir toutes les offres</ButtonBleu>

      <div className="mt-6 flex items-end justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight text-[#1a2238]">
          {tag}
        </h1>
        <div className="flex items-center gap-2 text-sm font-semibold text-[#2196f3]">
          <span className="material-symbols-outlined text-[20px] leading-none">
            work
          </span>
          <span>{response.total_results_size} offres</span>
        </div>
      </div>
      <div className="mt-3 h-0.5 w-full bg-gradient-to-r from-[#2196f3] via-[#2196f3]/70 to-[#2196f3]/10" />

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Job key={post.id} post={post} />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={response.total_pages}
        basePath={`/posts/tag/${encodeURIComponent(tag)}`}
      />
    </main>
  );
}
