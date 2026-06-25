"use client";

import { FC, FormEvent, useState } from "react";
import { Content } from "@prismicio/client";
import { useCandidatures } from "@/stores/candidatures";

type ContactFormProps = {
  post: Content.PostpageDocument;
  title: string;
};

const ContactForm: FC<ContactFormProps> = ({ post, title }) => {
  const add = useCandidatures((state) => state.add);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const emails = post.data.emails
    .map((item) => item.oneemail)
    .filter((email): email is string => Boolean(email));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const response = await fetch("/api/candidatures", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        postId: post.id,
        postUid: post.uid,
        title,
        emails,
        message,
      }),
    });

    if (!response.ok) {
      console.error("Échec de l'envoi de la candidature", response.status);
      return;
    }

    const result = await response.json();
    console.log("Candidature envoyée aux adresses :", result.sentTo);

    add(post);
    setSent(true);
    setMessage("");
  };

  return (
    <form className="mt-10" onSubmit={handleSubmit}>
      <textarea
        name="message"
        rows={6}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Postuler à cette offre ..."
        className="w-full rounded-md border border-zinc-300 bg-white p-4 text-sm text-[#1a2238] placeholder:text-zinc-400 focus:border-[#2196f3] focus:outline-none"
      />
      <div className="mt-4 flex items-center justify-end gap-4">
        {sent && (
          <span className="text-sm font-medium text-green-600">
            Candidature envoyée
          </span>
        )}
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-md bg-[#2196f3] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1a7fd4]"
        >
          Envoyer
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
