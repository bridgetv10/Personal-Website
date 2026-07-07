"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

const routes = [
  { href: "/", label: "home" },
  { href: "/projects", label: "projects" },
  { href: "/about", label: "about" },
  { href: "/now", label: "now" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Bridget Valdez — home">
          <span className="cube-mark" aria-hidden="true">
            <i /><i /><i /><i /><i /><i /><i /><i /><i />
          </span>
          bridget_valdez
        </Link>

        <nav className="nav-links" aria-label="Main">
          {routes.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className={pathname === r.href ? "active" : ""}
              aria-current={pathname === r.href ? "page" : undefined}
            >
              {r.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="kbd-btn"
            onClick={() => window.dispatchEvent(new CustomEvent("bv:palette"))}
            aria-label="Open command palette"
          >
            <span className="kbd-label">search</span>
            <kbd>&#8984;K</kbd>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
