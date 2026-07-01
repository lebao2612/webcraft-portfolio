"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

export default function ProjectGrid({
  projects,
  categories,
}: {
  projects: Project[];
  categories: string[];
}) {
  const [active, setActive] = useState<string>("Tất cả");
  const tabs = ["Tất cả", ...categories];

  const filtered =
    active === "Tất cả" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              active === t
                ? "bg-brand-600 text-white"
                : "border border-gray-200 bg-white text-gray-600 hover:border-brand-300 hover:text-brand-600"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 text-center text-gray-500">Chưa có dự án trong danh mục này.</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
