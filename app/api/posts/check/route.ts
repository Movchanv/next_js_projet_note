import { NextResponse } from "next/server";
import { createClient } from "@/prismicio";

// POST /api/posts/check — reçoit une liste d'ids et renvoie ceux encore présents sur Prismic
export async function POST(request: Request) {
  try {
    const { ids } = await request.json();

    if (!Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json({ existingIds: [] });
    }

    const client = createClient();
    const docs = await client.getAllByIDs(ids);
    const existingIds = docs.map((doc) => doc.id);

    return NextResponse.json({ existingIds });
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
}
