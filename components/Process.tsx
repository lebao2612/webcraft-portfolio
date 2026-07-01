"use client";

import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Trao đổi & tư vấn", desc: "Lắng nghe nhu cầu, tư vấn giải pháp và báo giá phù hợp." },
  { num: "02", title: "Thiết kế giao diện", desc: "Lên bố cục, thiết kế UI/UX, chốt phương án với bạn." },
  { num: "03", title: "Lập trình & kiểm thử", desc: "Phát triển sản phẩm, kiểm thử kỹ trên mọi thiết bị." },
  { num: "04", title: "Bàn giao & hỗ trợ", desc: "Đưa website lên mạng, hướng dẫn sử dụng và bảo trì." },
];

export default function Process() {
  return (
    <section className="bg-gray-50 py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Quy trình làm việc</h2>
          <p className="mt-4 text-gray-600">
            Minh bạch, rõ ràng theo từng bước – bạn luôn biết dự án đang ở đâu.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.1 }}
              className="relative rounded-2xl border border-gray-100 bg-white p-6"
            >
              <span className="text-4xl font-extrabold text-brand-100">{s.num}</span>
              <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
