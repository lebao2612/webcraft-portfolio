"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Trang chủ" },
  { href: "/#services", label: "Dịch vụ" },
  { href: "/projects", label: "Dự án" },
  { href: "/#lien-he", label: "Liên hệ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <nav className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white">
            W
          </span>
          <span>{site.brand}</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-brand-600"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href={site.contact.messenger}
            target="_blank"
            className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Nhận báo giá
          </Link>
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Mở menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <div
        className={cn(
          "overflow-hidden border-t border-gray-100 md:hidden",
          open ? "max-h-80" : "max-h-0",
          "transition-all duration-300"
        )}
      >
        <div className="container flex flex-col gap-1 py-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href={site.contact.messenger}
            target="_blank"
            className="mt-1 rounded-lg bg-brand-600 px-2 py-2.5 text-center text-sm font-semibold text-white"
          >
            Nhận báo giá
          </Link>
        </div>
      </div>
    </header>
  );
}
