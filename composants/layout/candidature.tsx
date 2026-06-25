import { FC } from "react";
import { asText, Content } from "@prismicio/client";

type CandidatureProps = {
  post: Content.PostpageDocument;
};

const Candidature: FC<CandidatureProps> = ({ post }) => {
  const titleParts: string[] = [];
  const bodyParts: string[] = [];

  for (const slice of post.data.slices) {
    if (slice.slice_type === "post_title") {
      titleParts.push(asText(slice.primary.posttitle));
    } else if (slice.slice_type === "post_text") {
      bodyParts.push(slice.primary.posttext ?? "");
    }
  }

  const title = titleParts[0] ?? "";
  const description = [...titleParts.slice(1), ...bodyParts]
    .filter(Boolean)
    .join("\n\n");
  const date = new Date(post.first_publication_date).toLocaleDateString("fr-FR");
  const tags = post.tags.join(", ");

  return (
    <article className="border-b border-zinc-200 py-5">
      <div className="flex items-center gap-2 text-sm font-semibold text-[#2196f3]">
        <span className="material-symbols-outlined text-[20px] leading-none">
          calendar_month
        </span>
        <span>{date}</span>
      </div>

      <h3 className="mt-2 text-base font-bold text-[#1a2238]">{title}</h3>

      {tags && (
        <div className="mt-1 flex items-center gap-2 text-xs font-semibold text-[#2196f3]">
          <span className="material-symbols-outlined text-[18px] leading-none">
            code
          </span>
          <span>{tags}</span>
        </div>
      )}

      <p className="mt-3 whitespace-pre-line text-xs leading-5 text-[#2196f3]/80">
        {description}
      </p>
    </article>
  );
};

export default Candidature;
