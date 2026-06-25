import { FC } from "react";
import Link from "next/link";

type TagProps = {
  label: string;
};

const Tag: FC<TagProps> = ({ label }) => {
  return (
    <Link
      href={`/posts/tag/${encodeURIComponent(label)}`}
      className="inline-flex items-center rounded-md border border-[#2196f3]/40 bg-[#2196f3]/5 px-3 py-1 text-xs font-medium text-[#2196f3] transition-colors hover:bg-[#2196f3] hover:text-white"
    >
      {label}
    </Link>
  );
};

export default Tag;
