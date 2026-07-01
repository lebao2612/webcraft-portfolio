import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, MessageCircle, Calendar, User, Tag } from "lucide-react";
import Gallery from "@/components/Gallery";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { site } from "@/data/site";

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: "Không tìm thấy dự án" };
  return {
    title: project.title,
    description: project.shortDesc,
    openGraph: {
      title: project.title,
      description: project.shortDesc,
      images: [{ url: project.thumbnail }],
    },
  };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const blocks = [
    { label: "Vấn đề", text: project.problem, color: "text-rose-600 bg-rose-50" },
    { label: "Giải pháp", text: project.solution, color: "text-brand-600 bg-brand-50" },
    { label: "Kết quả", text: project.result, color: "text-emerald-600 bg-emerald-50" },
  ];

  return (
    <article className="container py-10 md:py-14">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-brand-600"
      >
        <ArrowLeft size={16} /> Quay lại danh sách
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-3">
        {/* Cột trái: gallery + mô tả */}
        <div className="lg:col-span-2">
          <Gallery images={project.images} title={project.title} />

          <div className="mt-10 space-y-6">
            {blocks.map((b) => (
              <div key={b.label}>
                <span
                  className={`inline-block rounded-md px-2.5 py-1 text-xs font-semibold ${b.color}`}
                >
                  {b.label}
                </span>
                <p className="mt-2 leading-relaxed text-gray-700">{b.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cột phải: thông tin + CTA (sticky) */}
        <aside className="lg:col-span-1">
          <div className="lg:sticky lg:top-24">
            <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">
              {project.category}
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight">
              {project.title}
            </h1>
            <p className="mt-3 text-gray-600">{project.shortDesc}</p>

            <dl className="mt-6 space-y-3 border-y border-gray-100 py-6 text-sm">
              <div className="flex items-center gap-3 text-gray-600">
                <User size={16} className="text-gray-400" />
                <dt className="w-20 text-gray-400">Khách hàng</dt>
                <dd className="font-medium text-gray-800">{project.client}</dd>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Calendar size={16} className="text-gray-400" />
                <dt className="w-20 text-gray-400">Năm</dt>
                <dd className="font-medium text-gray-800">{project.year}</dd>
              </div>
              <div className="flex items-start gap-3 text-gray-600">
                <Tag size={16} className="mt-0.5 text-gray-400" />
                <dt className="w-20 shrink-0 text-gray-400">Công nghệ</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {project.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700"
                    >
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-6 space-y-3">
              <a
                href={project.demoUrl}
                target="_blank"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Xem demo trực tiếp <ExternalLink size={18} />
              </a>
              <a
                href={site.contact.messenger}
                target="_blank"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 px-6 py-3.5 font-semibold text-gray-800 transition-colors hover:border-brand-300 hover:text-brand-600"
              >
                <MessageCircle size={18} /> Làm dự án tương tự
              </a>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
