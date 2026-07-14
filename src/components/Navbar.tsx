"use client";

import { useState } from "react";
import Image from "next/image";
import { NAV_LINKS, WA_LINK } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[1000] border-b border-line bg-[rgba(247,241,228,.94)] backdrop-blur-[6px]">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-6 py-3.5">
        <a href="#top" className="flex items-center gap-3.5">
          <Image
            src="/assets/zlem.webp"
            alt="Özlem Yufka Atakum logosu"
            width={52}
            height={52}
            className="h-[52px] w-[52px] rounded-full border-2 border-clay object-cover"
          />
          <span className="font-serif text-[1.05rem] font-semibold">
            Özlem Yufka
            <small className="mt-0.5 block font-sans text-[.62rem] font-medium uppercase tracking-[.16em] text-ink-soft">
              Atakum · Samsun
            </small>
          </span>
        </a>

        <nav className="hidden gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[.78rem] font-semibold uppercase tracking-[.08em] text-ink-soft transition-colors hover:text-clay"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener"
            className="btn btn-clay hidden !px-5 !py-[11px] !text-[.72rem] md:inline-flex"
          >
            Sipariş Ver
          </a>
          <button
            aria-label="Menüyü aç/kapat"
            onClick={() => setOpen((v) => !v)}
            className="flex flex-col gap-[5px] md:hidden"
          >
            <span className="h-0.5 w-6 bg-ink" />
            <span className="h-0.5 w-6 bg-ink" />
            <span className="h-0.5 w-6 bg-ink" />
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-line bg-paper px-6 pb-2 md:hidden">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-line py-3.5 text-[.8rem] font-semibold uppercase tracking-[.08em] text-ink-soft"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
