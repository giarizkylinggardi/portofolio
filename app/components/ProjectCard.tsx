import { Link } from "react-router";
import type { ProjectItem } from "../data/portofolio";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isVideoCover = project.coverImage.endsWith(".mp4");

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition duration-200 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-md"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[var(--bg-muted)]">
        {isVideoCover ? (
          <video
            src={project.coverImage}
            muted
            loop
            playsInline
            autoPlay
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <img
            src={project.coverImage}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-subtle)]">
            <span className="font-medium text-[var(--accent)]">
              {project.category}
            </span>
            <span className="font-mono-tech">{project.year}</span>
          </div>

          <h3 className="mt-2.5 text-xl font-bold tracking-tight text-[var(--text-main)] transition group-hover:text-[var(--accent)]">
            {project.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[var(--text-subtle)]">
            {project.summary}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap gap-1.5">
            {(project.techStack ?? []).map((tech) => (
              <span
                key={tech}
                className="font-mono-tech rounded-md bg-[var(--bg-muted)] px-2.5 py-1 text-xs text-[var(--text-main)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <span className="font-mono-tech text-xs font-medium text-[var(--accent)]">
            Case Study →
          </span>
        </div>
      </div>
    </Link>
  );
}