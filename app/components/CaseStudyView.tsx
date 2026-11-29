import { Link } from "react-router";
import type { ProjectItem } from "../data/portofolio";

interface CaseStudyViewProps {
  project: ProjectItem;
}

export function CaseStudyView({ project }: CaseStudyViewProps) {
  const isCoverVideo = project.coverImage.endsWith(".mp4");

  return (
    <article className="mx-auto max-w-4xl px-6 py-14 md:py-20">
      <Link
        to="/work"
        className="font-mono-tech inline-flex items-center gap-1.5 text-xs font-medium text-(--text-subtle) transition hover:text-(--text-main)"
      >
        Back to All Projects
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3 text-xs text-(--text-subtle)">
          <span className="rounded-full bg-(--accent-soft) px-3 py-1 font-medium text-(--accent)">
            {project.category}
          </span>
          <span className= "font-mono-tech">{project.month}</span>
          <span className="font-mono-tech">{project.year}</span>
          <span>•</span>
          <span>{project.role}</span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-(--text-main) sm:text-4xl">
          {project.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-(--text-subtle) sm:text-lg">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech rounded-md border border-(--border-subtle) bg-(--bg-surface) px-3 py-1 text-xs text-(--text-main)"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.repoUrl || project.liveUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-(--border-subtle) bg-(--bg-surface) px-4 py-2.5 text-sm font-semibold text-(--text-main) transition hover:border-(--accent)"
              >
                GitHub Repository
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-(--accent) px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Live Demo
              </a>
            )}
          </div>
        )}
      </header>

      <div className="my-10 overflow-hidden rounded-2xl border border-(--border-subtle) bg-(--bg-surface)">
        {isCoverVideo ? (
          <video
            src={project.coverImage}
            controls
            playsInline
            className="w-full"
          />
        ) : (
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full object-cover"
          />
        )}
      </div>

      <section className="rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-6">
        <h2 className="text-lg font-bold text-(--text-main)">Ringkasan</h2>
        <p className="mt-2 text-sm leading-relaxed text-(--text-subtle)">
          {project.caseStudy.overview}
        </p>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-6">
          <h2 className="text-lg font-bold text-(--text-main)">Tantangan</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-(--text-subtle)">
            {project.caseStudy.challenge.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-6">
          <h2 className="text-lg font-bold text-(--text-main)">Solusi</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-(--text-subtle)">
            {project.caseStudy.solution.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {project.caseStudy.highlights.length > 0 && (
        <section className="mt-8 rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-6">
          <h2 className="text-lg font-bold text-(--text-main)">Fitur & Poin Utama</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-(--text-subtle)">
            {project.caseStudy.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {project.caseStudy.gallery.length > 0 && (
        <section className="mt-10 space-y-6">
          <h2 className="text-xl font-bold text-(--text-main)">
            Documentation & Preview
          </h2>
          {project.caseStudy.gallery.map((media) => {
            const isVideo =
              media.type === "video" || media.src.endsWith(".mp4");

            return (
              <figure
                key={media.src}
                className="overflow-hidden rounded-2xl border border-(--border-subtle) bg-(--bg-surface)"
              >
                {isVideo ? (
                  <video
                    src={media.src}
                    controls
                    playsInline
                    className="w-full bg-black"
                  />
                ) : (
                  <img
                    src={media.src}
                    alt={media.caption}
                    className="w-full object-cover"
                  />
                )}
                <figcaption className="border-t border-(--border-subtle) px-4 py-3 text-xs text-(--text-subtle)">
                  {media.caption}
                </figcaption>
              </figure>
            );
          })}
        </section>
      )}
    </article>
  );
}