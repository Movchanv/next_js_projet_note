import { createClient } from "@/prismicio";
import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import Job from "@/composants/layout/job";
import ButtonBleu from "@/composants/ui/buttonBleu";

export default async function Home() {
  const client = createClient();

  const page = await client.getSingle("homepage");

  const { results: posts } = await client.getByType("postpage", {
    orderings: [
      { field: "document.first_publication_date", direction: "desc" },
    ],
    pageSize: 6,
  });

  return (
    <main className="flex-1">
      <SliceZone slices={page.data.slices} components={components} />

      <section className="mx-auto w-full max-w-6xl px-6 py-10">
        <h2 className="text-3xl font-semibold tracking-tight text-[#1a2238]">
          Nos dernières opportunités
        </h2>
        <div className="mt-3 h-0.5 w-full bg-gradient-to-r from-[#2196f3] via-[#2196f3]/70 to-[#2196f3]/10" />

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Job key={post.id} post={post} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <ButtonBleu href="/posts">Voir toutes les offres</ButtonBleu>
        </div>
      </section>
    </main>
  );
}
