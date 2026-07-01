import type { Metadata } from "next";
import ProjectGrid from "@/components/ProjectGrid";
import { getAllProjects, getCategories } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Dự án",
  description: "Danh sách các website, web app và landing page chúng tôi đã thực hiện.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();
  const categories = getCategories();

  return (
    <div className="bg-gray-50/50">
      <section className="border-b border-gray-100 bg-white">
        <div className="container py-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Các dự án đã thực hiện</h1>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Tổng hợp những sản phẩm chúng tôi đã xây dựng. Bấm vào từng dự án để xem chi tiết và demo thực tế.
          </p>
        </div>
      </section>

      <section className="container py-14">
        <ProjectGrid projects={projects} categories={categories} />
      </section>
    </div>
  );
}
