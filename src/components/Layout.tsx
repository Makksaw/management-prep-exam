import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { useProgress } from "../progress";
import { Calculator } from "./Calculator";

const LINKS = [
  ["/", "Home"],
  ["/learn", "Learn"],
  ["/exam", "Mock exam"],
  ["/practice", "Practice"],
  ["/drill", "Drills"],
  ["/mistakes", "Mistakes"],
  ["/flashcards", "Cards"],
  ["/docs", "Theory"],
];

export function Layout({ children }: { children: ReactNode }) {
  const { progress, updateSettings } = useProgress();
  const dark = progress.settings.theme === "dark";
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <div className="topbar-inner">
          <NavLink to="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              A
            </span>
            <span className="brand-copy">
              <span className="brand-kicker">The Company</span>
              <span className="brand-name">Management ACS104</span>
            </span>
          </NavLink>
          <nav className="nav" aria-label="Primary">
            {LINKS.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : undefined)}>
                {label}
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            className="btn ghost icon-btn"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => updateSettings({ theme: dark ? "light" : "dark" })}
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </header>
      <main id="main" className="shell">
        {children}
      </main>
      <Calculator />
      <footer className="footer">
        <p>
          A study aid for the January exam. Questions marked unverified are practice, not an official solution key.
        </p>
      </footer>
    </>
  );
}
