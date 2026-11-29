import { Link } from "react-router";
import { profileData } from "../data/portofolio";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-14 md:py-20">
      <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
        About Me
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-4xl">
        Tentang {profileData.name}
      </h1>

      <div className="mt-8 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
            <img
              src={profileData.profileImage}
              alt={profileData.name}
              className="aspect-square w-full rounded-xl object-cover"
            />
          </div>
        </div>

        <div className="space-y-4 md:col-span-8">
          <p className="text-base leading-relaxed text-[var(--text-subtle)]">
            {profileData.subheadline}
          </p>
          <p className="text-sm leading-relaxed text-[var(--text-subtle)]">
            Berdomisili di {profileData.location}, saya terbiasa membangun aplikasi web dengan pendekatan terstruktur, pengujian fungsional bertahap, serta perhatian pada alur data dan antarmuka yang jelas.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={profileData.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Lihat / Unduh CV (PDF)
            </a>
            <Link
              to="/work"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-main)] transition hover:border-[var(--accent)]"
            >
              Jelajahi Proyek
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}