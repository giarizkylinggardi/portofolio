import { Link, useParams } from "react-router";
import { projectsData } from "../data/portofolio";
import { CaseStudyView } from "../components/CaseStudyView";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-[var(--text-main)]">
          Studi Kasus Tidak Ditemukan
        </h1>
        <p className="mt-2 text-sm text-[var(--text-subtle)]">
          Proyek yang kamu cari mungkin belum tersedia atau tautannya berubah.
        </p>
        <Link
          to="/work"
          className="mt-6 inline-block rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Kembali ke Semua Proyek
        </Link>
      </main>
    );
  }

  return <CaseStudyView project={project} />;
}