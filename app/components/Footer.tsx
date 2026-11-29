import { Link, useLocation } from "react-router";
import { profileData } from "../data/portofolio";

export function Footer() {
  const year = new Date().getFullYear();
  const { pathname } = useLocation();

  if (pathname === "/") {
    return null;
  }

  return (
    <footer className="border-t border-(--border-subtle) bg-(--bg-surface)">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-(--text-main)">
            {profileData.name} <br></br> © {year}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm">
          {/* {(profileData.navLinks ?? []).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-(--text-subtle) hover:text-(--text-main) transition"
            >
              {item.label}
            </Link>
          ))} */}
          {(profileData.socials ?? []).map((social) => (
            <a
              key={social.href}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="font-mono-tech text-xs font-medium text-(--accent) hover:underline"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}