"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Loader2, MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      contact: (form.elements.namedItem("contact") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Gửi thất bại");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Có lỗi xảy ra");
    }
  }

  return (
    <section id="lien-he" className="bg-gray-50 py-20 md:py-28">
      <div className="container">
        <div className="mx-auto grid max-w-5xl gap-10 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm md:grid-cols-2 md:p-12">
          {/* Cột giới thiệu */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Nhận tư vấn & báo giá miễn phí
            </h2>
            <p className="mt-4 text-gray-600">
              Để lại thông tin, chúng tôi sẽ liên hệ lại trong thời gian sớm nhất. Hoặc liên hệ
              nhanh qua các kênh bên dưới.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={site.contact.messenger}
                target="_blank"
                className="flex items-center gap-3 rounded-xl border border-gray-100 px-4 py-3 transition-colors hover:border-brand-300 hover:bg-brand-50"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#0084FF] text-white">
                  <MessageCircle size={20} />
                </span>
                <span>
                  <span className="block text-sm font-semibold">Nhắn Messenger</span>
                  <span className="block text-xs text-gray-500">Phản hồi nhanh nhất</span>
                </span>
              </a>
              <a
                href={`tel:${site.contact.phone}`}
                className="flex items-center gap-3 rounded-xl border border-gray-100 px-4 py-3 transition-colors hover:border-brand-300 hover:bg-brand-50"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-green-500 text-white">
                  <Phone size={20} />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{site.contact.phoneDisplay}</span>
                  <span className="block text-xs text-gray-500">Gọi trực tiếp</span>
                </span>
              </a>
            </div>
          </div>

          {/* Cột form */}
          <div>
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col items-center justify-center rounded-2xl bg-emerald-50 p-8 text-center"
              >
                <CheckCircle2 className="text-emerald-500" size={48} />
                <h3 className="mt-4 text-xl font-bold">Đã gửi thành công!</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Cảm ơn bạn. Chúng tôi sẽ liên hệ lại sớm nhất có thể.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 rounded-full border border-gray-200 px-5 py-2 text-sm font-semibold hover:border-brand-300 hover:text-brand-600"
                >
                  Gửi liên hệ khác
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium" htmlFor="name">
                    Họ và tên *
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    placeholder="Nguyễn Văn A"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium" htmlFor="contact">
                    Số điện thoại / Email *
                  </label>
                  <input
                    id="contact"
                    name="contact"
                    required
                    placeholder="0900 000 000"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium" htmlFor="message">
                    Nội dung
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Mô tả ngắn về dự án bạn cần làm..."
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>

                {status === "error" && (
                  <p className="text-sm text-rose-600">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={18} className="animate-spin" /> Đang gửi...
                    </>
                  ) : (
                    <>
                      Gửi liên hệ <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
