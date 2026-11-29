import { Link } from "react-router";
import { profileData } from "../data/portofolio";

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-16 pb-14 md:pt-24 md:pb-20">
      <div className="grid items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-(--border-subtle) bg-(--bg-surface) px-3.5 py-1 text-xs font-medium text-(--accent)">
            <span>{profileData.role}</span>
            <span>•</span>
            <span>{profileData.location}</span>
          </p>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-(--text-main) sm:text-5xl leading-[1.12]">
            {profileData.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-(--text-subtle) sm:text-lg">
            {profileData.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/work"
              className="rounded-xl bg-(--accent) px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              View Projects
            </Link>
            <Link
              to="/contact"
              className="rounded-xl border border-(--border-subtle) bg-(--bg-surface) px-5 py-3 text-sm font-semibold text-(--text-main) transition hover:border-(--accent)"
            >
              Contact Me
            </Link>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-2.5 shadow-sm">
            <div className="aspect-square w-full overflow-hidden rounded-xl bg-(--bg-muted)">
              <img
                src={profileData.profileImage}
                alt={profileData.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-2 pb-1">
              <div>
                <p className="text-sm font-semibold text-(--text-main)">
                  {profileData.name}
                </p>
                <p className="text-xs text-(--text-subtle)">
                  {profileData.role}
                </p>
              </div>
              <span className="font-mono-tech rounded-md bg-(--accent-soft) px-2.5 py-1 text-xs font-medium text-(--accent)">
                Available
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}