// app/mentions/page.tsx

import { createClient } from "@/prismicio";
import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";

export default async function MentionsPage() {
  const client = createClient();

  const page = await client.getSingle("mentionpage");

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <h1 className="text-4xl font-semibold tracking-tight text-[#1a2238]">
        Mentions Légales
      </h1>
      <div className="mt-3 h-0.5 w-full bg-gradient-to-r from-[#2196f3] via-[#2196f3]/70 to-[#2196f3]/10" />

      <div className="mt-10">
        <SliceZone slices={page.data.slices} components={components} />
      </div>
    </main>
  );
}
