import { projectsData } from "../data/portofolio";
import { ProjectCard } from "../components/ProjectCard";

export default function WorkPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-14 md:py-20">
      <header className="mb-10">
        <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-(--accent)">
          Archive & Work
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-(--text-main) sm:text-4xl">
          All Projects
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-(--text-subtle) sm:text-base">
          A complete list of projects that have been built along with their case study details and implementations.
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