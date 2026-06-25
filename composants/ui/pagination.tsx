import { FC } from "react";
import Link from "next/link";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  basePath: string;
};

const baseClass =
  "inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-3 text-sm font-medium transition-colors";

const Pagination: FC<PaginationProps> = ({
  currentPage,
  totalPages,
  basePath,
}) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const href = (p: number) => `${basePath}?page=${p}`;

  return (
    <nav className="mt-10 flex items-center justify-center gap-2">
      {currentPage > 1 ? (
        <Link
          href={href(currentPage - 1)}
          aria-label="Page précédente"
          className={`${baseClass} border-[#2196f3]/40 text-[#2196f3] hover:bg-[#2196f3] hover:text-white`}
        >
          ‹
        </Link>
      ) : (
        <span
          className={`${baseClass} cursor-not-allowed border-zinc-200 text-zinc-300`}
        >
          ‹
        </span>
      )}

      {pages.map((p) => (
        <Link
          key={p}
          href={href(p)}
          aria-current={p === currentPage ? "page" : undefined}
          className={
            p === currentPage
              ? `${baseClass} border-[#2196f3] bg-[#2196f3] text-white`
              : `${baseClass} border-[#2196f3]/40 text-[#2196f3] hover:bg-[#2196f3]/10`
          }
        >
          {p}
        </Link>
      ))}

      {currentPage < totalPages ? (
        <Link
          href={href(currentPage + 1)}
          aria-label="Page suivante"
          className={`${baseClass} border-[#2196f3]/40 text-[#2196f3] hover:bg-[#2196f3] hover:text-white`}
        >
          ›
        </Link>
      ) : (
        <span
          className={`${baseClass} cursor-not-allowed border-zinc-200 text-zinc-300`}
        >
          ›
        </span>
      )}
    </nav>
  );
};

export default Pagination;
