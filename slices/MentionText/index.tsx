import { FC } from "react";
import { Content } from "@prismicio/client";
import {
  SliceComponentProps,
  PrismicRichText,
} from "@prismicio/react";

export type MentionTextProps =
  SliceComponentProps<Content.MentionTextSlice>;

const MentionText: FC<MentionTextProps> = ({ slice }) => {
  return (
    <section className="mb-12">
      <div className="text-lg font-bold text-[#2196f3]">
        <PrismicRichText field={slice.primary.titlemention} />
      </div>

      <p className="mt-4 whitespace-pre-line text-sm leading-6 text-zinc-700">
        {slice.primary.mentiondescription}
      </p>
    </section>
  );
};

export default MentionText;