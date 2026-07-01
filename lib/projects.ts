import projectsData from "@/data/projects.json";

export type Project = {
  slug: string;
  title: string;
  shortDesc: string;
  category: string;
  techStack: string[];
  thumbnail: string;
  images: string[];
  demoUrl: string;
  featured: boolean;
  year: number;
  client: string;
  problem: string;
  solution: string;
  result: string;
};

const projects = projectsData as Project[];

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => b.year - a.year);
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getCategories(): string[] {
  return Array.from(new Set(projects.map((p) => p.category)));
}
