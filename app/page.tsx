import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import ProjectCard from "@/components/ProjectCard";
import { getFeaturedProjects } from "@/lib/projects";
import { site } from "@/data/site";

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <>
      <Hero />

      {/* Dự án nổi bật */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Dự án nổi bật</h2>
              <p className="mt-4 text-gray-600">
                Một số sản phẩm tiêu biểu chúng tôi đã thực hiện cho khách hàng.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-semibold text-brand-600 hover:gap-3 transition-all"
            >
              Xem tất cả <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <Services />

      <Process />

      <Testimonials />

      <ContactForm />

      {/* CTA cuối trang */}
      <section className="py-20">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl bg-brand-600 px-8 py-16 text-center text-white md:px-16">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-white/10" />
            <h2 className="relative text-balance text-3xl font-bold md:text-4xl">
              Bạn có ý tưởng cần biến thành website?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-brand-50">
              Nhắn tin cho chúng tôi để nhận tư vấn và báo giá miễn phí trong hôm nay.
            </p>
            <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={site.contact.messenger}
                target="_blank"
                className="rounded-full bg-white px-7 py-3.5 font-semibold text-brand-700 transition-transform hover:scale-105"
              >
                Nhắn Messenger
              </Link>
              <a
                href={`tel:${site.contact.phone}`}
                className="rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
              >
                Gọi {site.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
