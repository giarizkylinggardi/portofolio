import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { profileData } from "../data/portofolio";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  if (pathname === "/") {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-(--border-subtle) bg-(--bg-page)/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="font-mono-tech text-sm font-semibold tracking-tight text-(--text-main) hover:text-(--accent) transition"
        >
          {profileData.name}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {(profileData.navLinks ?? []).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive
                    ? "text-(--accent)"
                    : "text-(--text-subtle) hover:text-(--text-main)"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={open}
          className="inline-flex items-center justify-center rounded-lg border border-(--border-subtle) bg-(--bg-surface) px-3 py-1.5 text-xs font-medium text-(--text-main) md:hidden"
        >
          {open ? "Tutup" : "Menu"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <nav className="border-t border-(--border-subtle) bg-(--bg-surface) px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-3">
            {(profileData.navLinks ?? []).map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block py-1 text-sm font-medium ${
                      isActive
                        ? "text-(--accent)"
                        : "text-(--text-subtle) hover:text-(--text-main)"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}