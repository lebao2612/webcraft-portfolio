"use client";

import { motion } from "framer-motion";
import { LayoutTemplate, ShoppingCart, LayoutDashboard, Rocket, Smartphone, Search } from "lucide-react";

const services = [
  { icon: LayoutTemplate, title: "Landing Page", desc: "Trang đích tối ưu chuyển đổi, hợp để chạy quảng cáo." },
  { icon: ShoppingCart, title: "Website bán hàng", desc: "Giỏ hàng, thanh toán, quản lý đơn & tồn kho." },
  { icon: LayoutDashboard, title: "Web App / Dashboard", desc: "Ứng dụng quản lý, báo cáo, phân quyền theo nhu cầu." },
  { icon: Smartphone, title: "Chuẩn Mobile", desc: "Hiển thị mượt trên mọi thiết bị, mobile-first." },
  { icon: Search, title: "Tối ưu SEO", desc: "Lên top tìm kiếm, share Facebook hiển thị đẹp." },
  { icon: Rocket, title: "Tốc độ & Bảo trì", desc: "Tải nhanh, ổn định, hỗ trợ chỉnh sửa lâu dài." },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Dịch vụ của chúng tôi</h2>
          <p className="mt-4 text-gray-600">
            Từ ý tưởng đến sản phẩm hoàn chỉnh – chúng tôi đồng hành cùng bạn ở mọi giai đoạn.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="rounded-2xl border border-gray-100 bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <s.icon size={24} />
              </div>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
