import { Link } from "react-router";
import { projectsData } from "../data/portofolio";
import { ProjectCard } from "./ProjectCard";

export function FeaturedProjects() {
  const featured = projectsData.filter((item) => item.featured);
  const itemsToShow = featured.length > 0 ? featured : projectsData;

  return (
    <section className="mx-auto max-w-5xl px-6 py-14 md:py-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-(--accent)">
            Featured Work
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-(--text-main) sm:text-3xl">
            Featured Projects
          </h2>
          <p className="mt-2 max-w-xl text-sm text-(--text-subtle) sm:text-base">
            A collection of web and mobile applications developed through academic projects, independent practice, and hands-on experience.
          </p>
        </div>

        <Link
          to="/work"
          className="font-mono-tech inline-flex items-center gap-1.5 text-sm font-medium text-(--accent) hover:underline"
        >
          View All Projects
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