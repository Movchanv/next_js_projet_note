import { FC } from "react";

const ContactForm: FC = () => {
  return (
    <form className="mt-10">
      <textarea
        name="message"
        rows={6}
        placeholder="Postuler à cette offre ..."
        className="w-full rounded-md border border-zinc-300 bg-white p-4 text-sm text-[#1a2238] placeholder:text-zinc-400 focus:border-[#2196f3] focus:outline-none"
      />
      <div className="mt-4 flex justify-end">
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
