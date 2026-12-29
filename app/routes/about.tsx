import { Link } from "react-router";
import { profileData, projectsData } from "../data/portofolio";

const toolGroups = [
  {
    title: "Programming Languages",
    tools: ["JavaScript","PHP", "Dart"],
  },
  {
    title: "Frontend Development",
    tools: [ "React", "Tailwind CSS"],
  },
  {
    title: "Mobile Development",
    tools: ["Flutter", "Dart"],
  },
  {
    title: "Backend Development",
    tools: [ "Laravel", "Rest API"],
  },
  {
    title: "Database & systems",
    tools: ["MySQL", "Relational data", "Role-based access", "SAW recommendations"],
  },
  {
    title: "Workflow & Version Control",
    tools: ["Rational Unified Process", "Prototype", "Github", "Git"],
  },
  {
    title: "Quality Assurance & Testing",
    tools: ["Black-box testing", "Equivalence Partitioning", "Alpha Testing", "Beta Testing", "Usability Testing"],
  },
  {
    title: "Project Management & Tools",
    tools: ["Notion", "Visual Studio Code", "Laragon", "Figma", "Balsamiq", "Draw.io"],
  },
];

const certifications = [
  {
    date: "Jun 2025",
    title: "Belajar Dasar Manajemen Proyek",
    organization: "Dicoding Indonesia",
    focus: "Project Management Fundamentals",
  },
  {
    date: "May 2023",
    title: "Belajar Dasar Pemrograman JavaScript",
    organization: "Dicoding Indonesia",
    focus: "JavaScript Fundamentals",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 pb-20 md:px-10">
      <header className="pt-12 md:pt-16">
        <p className="font-mono-tech text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-(--accent)">
          About
        </p>
        <h1 className="mt-4 max-w-4xl font-serif text-[clamp(3rem,7vw,6rem)] leading-[0.94] tracking-[-0.07em] text-(--text-main)">
          Turning ideas and requirements
          <br />
          <em className="font-normal text-(--accent)">into practical digital solutions.</em>
        </h1>
      </header>

      <section className="mt-10 grid gap-8 md:mt-16 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] md:gap-16">
        <figure>
          <img
            src={profileData.profileImage}
            alt={`Portrait of ${profileData.name}`}
            className="aspect-[4/5] w-full max-w-[22rem] object-cover"
          />
          <figcaption className="mt-3">
            <p className="text-sm font-semibold text-(--text-main)">{profileData.name}</p>
            <p className="mt-1 text-xs text-(--accent)">{profileData.role}</p>
          </figcaption>
        </figure>

        <div className="self-center">
          <h2 className="max-w-xl font-serif text-2xl leading-tight tracking-[-0.04em] text-(--text-main) sm:text-3xl">
            I work across frontend and backend development, from understanding requirements to implementing and testing applications.
          </h2>
          <div className="mt-5 max-w-xl space-y-4 text-sm leading-7 text-(--text-subtle)">
            <p>
              I’m Gia Rizky Linggardi, an Informatics Engineering graduate based in {profileData.location}.
              I build web applications using React, PHP, Laravel, and MySQL, and mobile applications using Flutter.
            </p>
            <p>
              My process includes system analysis, interface design, database structuring, REST API integration,
              and functional testing. I enjoy improving my technical skills and building solutions that address real-world needs.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={profileData.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center border border-(--accent) bg-(--accent) px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
            >
              View resume
            </a>
            <Link
              to="/work"
              className="inline-flex items-center border border-(--border-subtle) px-4 py-2.5 text-sm font-medium text-(--text-main) transition hover:border-(--accent)"
            >
              Explore projects
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-20 border-t border-(--border-subtle) pt-10 md:mt-28 md:pt-14" aria-labelledby="experience-title">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(14rem,0.8fr)] md:items-end">
          <h2
            className="font-serif text-3xl tracking-[-0.05em] text-(--text-main) sm:text-4xl"
            id="experience-title"
          >
            Experience.
          </h2>
          <p className="max-w-sm text-sm leading-6 text-(--text-subtle)">
            Designing and Building systems for real-world workflows.
          </p>
        </div>

        <article className="mt-8 grid gap-3 border-b border-(--border-subtle) py-6 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-8">
          <p className="font-mono-tech pt-1 text-[0.68rem] text-(--text-subtle)">
            Sep – Oct 2025
          </p>
          <div>
            <p className="text-xs font-medium text-(--accent)">
              Garut Regency Department of Communication and Informatics
            </p>
            <h3 className="mt-2 font-serif text-2xl tracking-[-0.04em] text-(--text-main)">
              Full-Stack Developer Intern
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-(--text-subtle)">
              Contributed to SIPKL, a web-based internship management system developed with the
              Informatics Applications Division.
            </p>
            <ul className="mt-4 max-w-3xl space-y-2 pl-4 text-sm leading-6 text-(--text-main) marker:text-(--accent)">
              <li>
                Built workflows for registration, document verification,
                department placement, and progress reporting.
              </li>
              <li>
                Shaped role-specific features for students and institutional
                and department administrators.
              </li>
              <li>
                Followed the Rational Unified Process and validated core
                scenarios using Equivalence Partitioning.
              </li>
            </ul>
            <Link
              to="/projects/sipkl-diskominfo-kabupaten-garut"
              className="mt-4 inline-flex text-xs font-medium text-(--accent) underline underline-offset-4 transition hover:text-(--text-main)"
            >
              Read the SIPKL case study
            </Link>
          </div>
        </article>
      </section>

      <section className="mt-20 border-t border-(--border-subtle) pt-10 md:mt-24 md:pt-14" aria-labelledby="selected-work-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-tech text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-(--accent)">
              Selected work
            </p>
            <h2
              className="mt-2 font-serif text-3xl tracking-[-0.05em] text-(--text-main) sm:text-4xl"
              id="selected-work-title"
            >
              Ideas, made useful.
            </h2>
          </div>
          <Link
            to="/work"
            className="text-xs font-medium text-(--text-main) underline underline-offset-4 transition hover:text-(--accent)"
          >
            View all projects ↗
          </Link>
        </div>

        <div className="mt-6 divide-y divide-(--border-subtle) border-y border-(--border-subtle)">
          {projectsData.map((project) => (
            <article
              key={project.slug}
              className="grid gap-3 py-6 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-8"
            >
              <p className="font-mono-tech pt-1 text-[0.68rem] text-(--text-subtle)">
                {project.month} {project.year}
              </p>
              <div>
                <p className="text-xs font-medium text-(--accent)">{project.role}</p>
                <h3 className="mt-2 font-serif text-2xl leading-tight tracking-[-0.04em] text-(--text-main)">
                  {project.title}
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-(--text-subtle)">
                  {project.caseStudy.overview}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[0.68rem] text-(--text-subtle)">
                  {project.techStack.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
                <Link
                  to={`/projects/${project.slug}`}
                  className="mt-4 inline-flex text-xs font-medium text-(--text-main) underline underline-offset-4 transition hover:text-(--accent)"
                >
                  Explore case study
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="mt-20 border-t border-(--border-subtle) pt-10 md:mt-24 md:pt-14"
        aria-labelledby="education-title"
      >
        <h2
          className="font-serif text-3xl tracking-[-0.05em] text-(--text-main) sm:text-4xl"
          id="education-title"
        >
          Education &amp; continued learning.
        </h2>
        <div className="mt-7 grid gap-8 md:grid-cols-2 md:gap-12">
          <article>
            <p className="font-mono-tech text-[0.68rem] text-(--text-subtle)">
              Sep 2022 – Sep 2026
            </p>
            <h3 className="mt-3 text-base font-medium text-(--text-main)">
              Institut Teknologi Garut
            </h3>
            <p className="mt-1 text-sm leading-6 text-(--text-subtle)">
              Bachelor of Computer Science -
              <br />
              Informatics Engineering
            </p>
            <p className="mt-2 text-sm text-(--text-subtle)">GPA 3.62 / 4.00</p>
          </article>

          <article>
            <p className="font-mono-tech text-[0.68rem] text-(--text-subtle)">
              Jul 2025
            </p>
            <p className="mt-3 text-xs font-medium text-(--accent)">
              Certiport (Pearson VUE) / CertNexus
            </p>
            <h3 className="mt-2 text-base font-medium text-(--text-main)">
              Information Technology Specialist — Data Analytics
            </h3>
            <p className="mt-2 text-sm leading-6 text-(--text-subtle)">
              Completed the certification examination, covering data
              fundamentals, manipulation, analysis, visualization and
              communication, and responsible analytics practices.
            </p>
          </article>
        </div>
      </section>

      <section
        className="mt-20 border-t border-(--border-subtle) pt-10 md:mt-24 md:pt-14"
        aria-labelledby="certifications-title"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            className="font-serif text-3xl tracking-[-0.05em] text-(--text-main) sm:text-4xl"
            id="certifications-title"
          >
            Selected certifications.
          </h2>
        </div>

        <div className="mt-6 divide-y divide-(--border-subtle) border-y border-(--border-subtle)">
          {certifications.map((certification) => (
            <article
              key={certification.title}
              className="grid gap-2 py-5 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-8"
            >
              <p className="font-mono-tech pt-1 text-[0.68rem] text-(--text-subtle)">
                {certification.date}
              </p>
              <div>
                <h3 className="text-sm font-medium text-(--text-main) underline underline-offset-4">
                  {certification.title}
                </h3>
                <p className="mt-2 text-xs text-(--text-subtle)">
                  {certification.organization}
                </p>
                <p className="mt-2 text-sm leading-6 text-(--text-subtle)">
                  Topics: {certification.focus}.
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <a
            href={profileData.certiUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-medium text-(--text-main) underline underline-offset-4 transition hover:text-(--accent)"
          >
            View all certificates ↗
          </a>

      <section className="mt-20 border-t border-(--border-subtle) pt-10 md:mt-24 md:pt-14" aria-labelledby="tools-title">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(14rem,0.8fr)] md:items-end">
          <h2
            className="font-serif text-3xl tracking-[-0.05em] text-(--text-main) sm:text-4xl"
            id="tools-title"
          >
            Tools, in context.
          </h2>
          <p className="max-w-sm text-sm leading-6 text-(--text-subtle)">
            A practical toolkit for designing and building web applications.
          </p>
        </div>

        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {toolGroups.map((group) => (
            <section key={group.title} aria-label={group.title}>
              <h3 className="font-serif text-xl tracking-[-0.03em] text-(--text-main)">
                {group.title}
              </h3>
              <ul className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-xs leading-6 text-(--text-subtle)">
                {group.tools.map((tool, index) => (
                  <li key={tool}>
                    {tool}
                    {index < group.tools.length - 1 ? "," : ""}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
