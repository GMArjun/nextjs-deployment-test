"use client";

import Image from "next/image";

export default function Header() {
  return (
    <header className="h-14 fixed top-0 z-50 bg-black text-white px-6 py-3 flex items-center shadow-xs w-full">
      <div className="flex h-full w-full items-center justify-between">
        <Image
          src="/images/gxs_logo_white.png"
          alt="GxS Logo"
          width={134}
          height={57}
          className="h-[57px] w-auto"
        />
      </div>
    </header>
  );
}
