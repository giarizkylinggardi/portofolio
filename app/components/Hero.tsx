import { Link } from "react-router";
import { profileData } from "../data/portofolio";

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-16 pb-14 md:pt-24 md:pb-20">
      <div className="grid items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1 text-xs font-medium text-[var(--accent)]">
            <span>{profileData.role}</span>
            <span>•</span>
            <span>{profileData.location}</span>
          </p>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-5xl leading-[1.12]">
            {profileData.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-subtle)] sm:text-lg">
            {profileData.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/projects"
              className="rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              Lihat Proyek
            </Link>
            <Link
              to="/contact"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-main)] transition hover:border-[var(--accent)]"
            >
              Hubungi Saya
            </Link>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 shadow-sm">
            <div className="aspect-[4/4] w-full overflow-hidden rounded-xl bg-[var(--bg-muted)]">
              <img
                src={profileData.profileImage}
                alt={profileData.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-2 pb-1">
              <div>
                <p className="text-sm font-semibold text-[var(--text-main)]">
                  {profileData.name}
                </p>
                <p className="text-xs text-[var(--text-subtle)]">
                  {profileData.role}
                </p>
              </div>
              <span className="font-mono-tech rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-medium text-[var(--accent)]">
                Available
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}