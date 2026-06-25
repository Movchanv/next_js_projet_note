import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

export async function POST(request: NextRequest) {
  const expectedSecret = process.env.PRISMIC_WEBHOOK_SECRET;
  if (expectedSecret) {
    const body = await request.json().catch(() => null);
    if (!body || body.secret !== expectedSecret) {
      return NextResponse.json({ error: "Secret invalide." }, { status: 401 });
    }
  }

  revalidateTag("prismic", "max");

  return NextResponse.json({ revalidated: true, now: Date.now() });
}