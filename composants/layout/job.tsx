import { FC } from "react";
import { asText, Content } from "@prismicio/client";

type JobProps = {
  post: Content.PostpageDocument;
};

const Job: FC<JobProps> = ({ post }) => {
  const titleParts: string[] = [];
  const textParts: string[] = [];

  for (const slice of post.data.slices) {
    if (slice.slice_type === "post_title") {
      titleParts.push(asText(slice.primary.posttitle));
    } else if (slice.slice_type === "post_text") {
      textParts.push(slice.primary.posttext ?? "");
    }
  }

  const title = titleParts[0] ?? "";

  const descriptionSource =
    textParts.length > 0
      ? textParts.join(" ")
      : titleParts.slice(1).join(" ");

  const words = descriptionSource.trim().split(/\s+/).filter(Boolean);
  const description =
    words.length > 8 ? `${words.slice(0, 8).join(" ")} …` : words.join(" ");

  const date = new Date(post.first_publication_date).toLocaleDateString("fr-FR");
  const tags = post.tags.join(", ");

  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-bold text-[#1a2238]">{title}</h3>
        <button
          type="button"
          aria-label="Sauvegarder l'offre"
          className="text-[#1a2238] transition-colors hover:text-[#2196f3]"
        >
          <span className="material-symbols-outlined text-[22px] leading-none">
            bookmark
          </span>
        </button>
      </div>

      <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#2196f3]">
        <span className="material-symbols-outlined text-[20px] leading-none">
          calendar_month
        </span>
        <span>{date}</span>
      </div>

      {tags && (
        <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#2196f3]">
          <span className="material-symbols-outlined text-[20px] leading-none">
            code
          </span>
          <span>{tags}</span>
        </div>
      )}

      <p className="mt-5 text-[15px] leading-6 text-[#1a2238]">
        {description}
      </p>
    </article>
  );
};

export default Job;
