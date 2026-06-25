import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b-4 border-[#2196f3] bg-[#131a3a]">
      <div className="mx-auto flex h-16 items-center justify-between px-6">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="DEV"
            width={72}
            height={20}
            priority
            className="h-5 w-auto brightness-0 invert"
          />
        </Link>

        <div className="flex items-center gap-5">
          <Link
            href="/mentions"
            aria-label="Mentions légales"
            className="flex items-center justify-center text-white/90 transition-colors hover:text-white"
          >
            <span className="material-symbols-outlined text-[26px] leading-none">
              gavel
            </span>
          </Link>

          <Link
            href="/profil"
            aria-label="Mon profil"
            className="flex items-center justify-center text-white/90 transition-colors hover:text-white"
          >
            <span className="material-symbols-outlined text-[28px] leading-none">
              account_circle
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
