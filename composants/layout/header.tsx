import Image from "next/image";

export default function Header() {
  return (
    <header className="border-b-4 border-[#2196f3] bg-[#131a3a]">
      <div className="mx-auto flex h-16 items-center justify-between px-6">

        <Image
          src="/logo.png"
          alt="DEV"
          width={72}
          height={20}
          priority
          className="h-5 w-auto brightness-0 invert"
        />

        <button
          type="button"
          aria-label="Compte"
          className="flex items-center justify-center text-white/90 transition-colors hover:text-white"
        >
          <span className="material-symbols-outlined text-[28px] leading-none">
            account_circle
          </span>
        </button>
      </div>
    </header>
  );
}
