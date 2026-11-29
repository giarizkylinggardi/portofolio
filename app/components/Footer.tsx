import { Link } from "react-router";
import { profileData } from "../data/portofolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-[var(--text-main)]">
            {profileData.name}
          </p>
          <p className="mt-1 text-xs text-[var(--text-subtle)]">
            © {year} {profileData.name}. Dibangun dengan React Router & Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm">
          {(profileData.navLinks ?? []).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-[var(--text-subtle)] hover:text-[var(--text-main)] transition"
            >
              {item.label}
            </Link>
          ))}
          {(profileData.socials ?? []).map((social) => (
            <a
              key={social.href}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="font-mono-tech text-xs font-medium text-[var(--accent)] hover:underline"
            >
              {social.label} ↗
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}