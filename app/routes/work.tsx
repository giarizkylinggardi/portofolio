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
          Selected Projects
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-(--text-subtle) sm:text-base">
          A collection of web and mobile applications developed through academic projects, independent practice, and hands-on experience. Each project reflects my approach to understanding requirements, implementing functionality, and solving practical problems through software development.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {projectsData.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
        <a className="editorial-link mx-auto md:col-span-2 inline-flex items-center gap-1" href="https://github.com/giarizkylinggardi" target="_blank" rel="noreferrer">
          More on GitHub
          <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right md:col-span-2" aria-hidden="true">
            <path d="M8 7h10v10"></path>
            <path d="M8 17 17 7"></path>
          </svg>
        </a>
      </div>
    </main>    
  );
}