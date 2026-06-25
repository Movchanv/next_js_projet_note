import { FC } from "react";

type TagProps = {
  label: string;
};

const Tag: FC<TagProps> = ({ label }) => {
  return (
    <span className="inline-flex items-center rounded-md border border-[#2196f3]/40 bg-[#2196f3]/5 px-3 py-1 text-xs font-medium text-[#2196f3]">
      {label}
    </span>
  );
};

export default Tag;
