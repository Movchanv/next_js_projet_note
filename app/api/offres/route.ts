import { NextResponse } from "next/server";
import { asText, Content } from "@prismicio/client";
import { createClient } from "@/prismicio";

function extractContent(post: Content.PostpageDocument) {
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

  return { title, description };
}

export async function GET() {
  try {
    const client = createClient();

    const { results } = await client.getByType("postpage", {
      orderings: [
        { field: "document.first_publication_date", direction: "desc" },
      ],
      pageSize: 3,
    });

    const offers = results.map((post) => {
      const { title, description } = extractContent(post);
      return {
        id: post.id,
        uid: post.uid,
        title,
        description,
        date: post.first_publication_date,
        tags: post.tags,
        url: `/posts/${post.uid}`,
      };
    });

    return NextResponse.json({ count: offers.length, offers });
  } catch {
    return NextResponse.json(
      { error: "Impossible de récupérer les offres." },
      { status: 500 },
    );
  }
}
