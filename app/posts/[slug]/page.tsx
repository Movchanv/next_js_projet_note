import { createClient } from "@/prismicio";
import { asText } from "@prismicio/client";
import { notFound } from "next/navigation";
import ButtonBleu from "@/composants/ui/buttonBleu";
import Tag from "@/composants/ui/tag";
import ContactForm from "@/composants/forms/contact-form";

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const client = createClient();

  const post = await client.getByUID("postpage", slug).catch(() => null);
  if (!post) notFound();

  const titleTexts: string[] = [];
  const bodyTexts: string[] = [];

  for (const slice of post.data.slices) {
    if (slice.slice_type === "post_title") {
      titleTexts.push(asText(slice.primary.posttitle));
    } else if (slice.slice_type === "post_text") {
      bodyTexts.push(slice.primary.posttext ?? "");
    }
  }

  const title = titleTexts[0] ?? "";
  const description = [...titleTexts.slice(1), ...bodyTexts]
    .filter(Boolean)
    .join("\n\n");

  const date = new Date(post.first_publication_date).toLocaleDateString("fr-FR");

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <ButtonBleu href="/posts">‹ Voir toutes les offres</ButtonBleu>

      <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#1a2238]">
        {title}
      </h1>
      <div className="mt-3 h-0.5 w-full bg-gradient-to-r from-[#2196f3] via-[#2196f3]/70 to-[#2196f3]/10" />

      <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#2196f3]">
        <span className="material-symbols-outlined text-[20px] leading-none">
          calendar_month
        </span>
        <span>{date}</span>
      </div>

      {post.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
      )}

      <p className="mt-8 whitespace-pre-line text-[15px] leading-7 text-[#1a2238]">
        {description}
      </p>

      <ContactForm post={post} title={title} />
    </main>
  );
}
