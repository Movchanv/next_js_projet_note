import { FC, ReactNode } from "react";
import Link from "next/link";

type ButtonBleuProps = {
  children: ReactNode;
  href?: string;
};

const classes =
  "inline-flex items-center justify-center rounded-md bg-[#2196f3] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1a7fd4]";

const ButtonBleu: FC<ButtonBleuProps> = ({ children, href }) => {
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes}>
      {children}
    </button>
  );
};

export default ButtonBleu;
