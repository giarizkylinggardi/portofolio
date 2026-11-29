import { Link, useParams } from "react-router";
import { projectsData } from "../data/portofolio";
import { CaseStudyView } from "../components/CaseStudyView";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-(--text-main)">
          Case Study Not Found
        </h1>
        <p className="mt-2 text-sm text-(--text-subtle)">
          The project you're looking for may not be available or its link may have changed.
        </p>
        <Link
          to="/work"
          className="mt-6 inline-block rounded-xl bg-(--accent) px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to All Projects
        </Link>
      </main>
    );
  }

  return <CaseStudyView project={project} />;
}