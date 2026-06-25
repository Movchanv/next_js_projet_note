"use server";

type CandidatureRecord = {
  postId: string;
  postUid: string | null;
  title: string;
  emails: string[];
  message: string;
  sentAt: string;
};

const candidatures: CandidatureRecord[] = [];

export type SendCandidatureInput = {
  postId: string;
  postUid: string | null;
  title: string;
  emails: string[];
  message: string;
};

export async function sendCandidature(input: SendCandidatureInput) {
  const record: CandidatureRecord = {
    ...input,
    sentAt: new Date().toISOString(),
  };

  candidatures.push(record);

  console.log("[server] Candidature à envoyer aux adresses :", input.emails);
  console.log("[server] Offre :", input.title, `(uid: ${input.postUid})`);
  console.log("[server] Message :", input.message);
  console.log("[server] Total candidatures stockées :", candidatures.length);

  return { ok: true, sentTo: input.emails };
}
