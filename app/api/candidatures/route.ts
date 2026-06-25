import { NextResponse } from "next/server";

type CandidatureRecord = {
  postId: string;
  postUid: string | null;
  title: string;
  emails: string[];
  message: string;
  sentAt: string;
};

const candidatures: CandidatureRecord[] = [];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { postId, postUid, title, emails, message } = body ?? {};

    if (!postId) {
      return NextResponse.json(
        { error: "postId manquant." },
        { status: 400 },
      );
    }

    const cleanEmails = Array.isArray(emails)
      ? emails.filter((e: unknown): e is string => Boolean(e))
      : [];

    const record: CandidatureRecord = {
      postId: String(postId),
      postUid: postUid ?? null,
      title: String(title ?? ""),
      emails: cleanEmails,
      message: String(message ?? ""),
      sentAt: new Date().toISOString(),
    };

    candidatures.push(record);

    if (cleanEmails.length === 0) {
      console.warn("[API] Aucun destinataire configuré pour cette offre.");
    } else {
      console.log("[API] Candidature à envoyer aux adresses :", cleanEmails);
    }
    console.log("[API] Offre :", record.title, `(uid: ${record.postUid})`);
    console.log("[API] Message :", record.message);
    console.log("[API] Total candidatures stockées :", candidatures.length);

    return NextResponse.json(
      { ok: true, sentTo: record.emails },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { error: "Requête invalide." },
      { status: 400 },
    );
  }
}

export async function GET() {
  return NextResponse.json({ candidatures });
}
