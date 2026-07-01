"use client";

import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";

// Thanh liên hệ nổi – hiển thị ở mọi trang, đặc biệt hữu ích trên mobile.
export default function FloatingContact() {
  const items = [
    {
      href: site.contact.messenger,
      label: "Messenger",
      bg: "bg-[#0084FF]",
      icon: <MessageCircle size={22} />,
      external: true,
    },
    {
      href: site.contact.zalo,
      label: "Zalo",
      bg: "bg-[#0068FF]",
      icon: <span className="text-[11px] font-bold tracking-tight">Zalo</span>,
      external: true,
    },
    {
      href: `tel:${site.contact.phone}`,
      label: "Gọi điện",
      bg: "bg-green-500",
      icon: <Phone size={22} />,
      external: false,
    },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      {items.map((it) => (
        <a
          key={it.label}
          href={it.href}
          target={it.external ? "_blank" : undefined}
          aria-label={it.label}
          title={it.label}
          className={`group grid h-12 w-12 place-items-center rounded-full text-white shadow-lg transition-transform hover:scale-110 ${it.bg}`}
        >
          {it.icon}
        </a>
      ))}
    </div>
  );
}
