import { createClient } from "@/prismicio";
import Job from "@/composants/layout/job";
import Tag from "@/composants/ui/tag";
import Pagination from "@/composants/ui/pagination";

const PAGE_SIZE = 6;

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);

  const client = createClient();

  const response = await client.getByType("postpage", {
    orderings: [
      { field: "document.first_publication_date", direction: "desc" },
    ],
    page: currentPage,
    pageSize: PAGE_SIZE,
  });
  const posts = response.results;

  const allPosts = await client.getAllByType("postpage");
  const tags = [...new Set(allPosts.flatMap((post) => post.tags))].sort();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="flex items-end justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight text-[#1a2238]">
          {"Offres d'emploi"}
        </h1>
        <div className="flex items-center gap-2 text-sm font-semibold text-[#2196f3]">
          <span className="material-symbols-outlined text-[20px] leading-none">
            work
          </span>
          <span>{response.total_results_size} offres</span>
        </div>
      </div>
      <div className="mt-3 h-0.5 w-full bg-gradient-to-r from-[#2196f3] via-[#2196f3]/70 to-[#2196f3]/10" />

      {tags.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Job key={post.id} post={post} />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={response.total_pages}
        basePath="/posts"
      />
    </main>
  );
}
