"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-grid">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-brand-50 to-transparent" />
      <div className="container py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            Nhận thiết kế Web App & Landing Page
          </span>

          <h1 className="mt-6 text-balance text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            {site.tagline}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-gray-600">
            {site.description}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/20 transition-colors hover:bg-brand-700"
            >
              Xem các dự án <ArrowRight size={18} />
            </Link>
            <Link
              href={site.contact.messenger}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-7 py-3.5 font-semibold text-gray-800 transition-colors hover:border-brand-300 hover:text-brand-600"
            >
              <MessageCircle size={18} /> Liên hệ ngay
            </Link>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-center">
            {[
              { num: "20+", label: "Dự án hoàn thành" },
              { num: "100%", label: "Chuẩn responsive" },
              { num: "24/7", label: "Hỗ trợ" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold text-brand-600 md:text-3xl">{s.num}</div>
                <div className="mt-1 text-xs text-gray-500 md:text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
