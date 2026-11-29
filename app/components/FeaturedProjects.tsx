import { Link } from "react-router";
import { projectsData } from "../data/portofolio";
import { ProjectCard } from "./ProjectCard";

export function FeaturedProjects() {
  const featured = projectsData.filter((item) => item.featured);
  const itemsToShow = Array.isArray(projectsData)
  ? projectsData.filter((item) => item.featured).length > 0
    ? projectsData.filter((item) => item.featured)
    : projectsData
  : [];

  return (
    <section className="mx-auto max-w-5xl px-6 py-14 md:py-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Featured Work
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-main)] sm:text-3xl">
            Proyek Pilihan
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[var(--text-subtle)] sm:text-base">
            Beberapa proyek aplikasi web dan antarmuka yang telah dikerjakan beserta studi kasusnya.
          </p>
        </div>

        <Link
          to="/work"
          className="font-mono-tech inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
        >
          Lihat Semua Proyek →
        </Link>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {itemsToShow.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}