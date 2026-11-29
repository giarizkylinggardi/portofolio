import { projectsData } from "../data/portofolio";
import { ProjectCard } from "../components/ProjectCard";

export default function WorkPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-14 md:py-20">
      <header className="mb-10">
        <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          Archive & Work
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-4xl">
          Semua Proyek
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-subtle)] sm:text-base">
          Daftar lengkap proyek yang telah dibuat beserta detail studi kasus dan implementasinya.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {projectsData.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </main>
  );
}