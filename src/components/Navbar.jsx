import React from "react";
import {
  Menu,
  Moon,
  SunMedium,
  X,
} from "lucide-react";
import { portfolio } from "../data/portfolio";

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "About", href: "#about", id: "about" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
];

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      onClick={onToggle}
      className="relative flex h-9 w-16 items-center rounded-full border border-outline-variant bg-surface-container-low p-1 transition-colors hover:border-primary"
    >
      <span
        className={`absolute flex h-7 w-7 items-center justify-center rounded-full bg-surface text-primary shadow-sm transition-transform duration-300 ${
          isDark ? "translate-x-7" : "translate-x-0"
        }`}
      >
        {isDark ? (
          <Moon size={14} strokeWidth={2} aria-hidden="true" />
        ) : (
          <SunMedium size={14} strokeWidth={2} aria-hidden="true" />
        )}
      </span>
    </button>
  );
}

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [activeId, setActiveId] = React.useState("home");

  React.useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || sections.length === 0) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections[0]) {
          setActiveId(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -68% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant/70 bg-background/85 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-3 sm:px-8 lg:px-10"
      >
        <a
          href="#home"
          onClick={closeMenu}
          className="shrink-0 text-sm font-bold tracking-tight text-on-surface"
        >
          {portfolio.name}
        </a>

        <div className="hidden items-center gap-5 xl:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={activeId === item.id ? "location" : undefined}
              className={`border-b-2 py-2 text-xs font-medium transition-colors ${
                activeId === item.id
                  ? "border-primary text-primary"
                  : "border-transparent text-on-surface-variant hover:text-primary"
              }`}
            >
              {item.label}
            </a>
          ))}

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>

        <div className="flex items-center gap-3 xl:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-outline-variant text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            {menuOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-outline-variant bg-background px-5 py-4 xl:hidden sm:px-8"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={activeId === item.id ? "location" : undefined}
                onClick={closeMenu}
                className={`border-b border-outline-variant py-3 text-sm transition-colors ${
                  activeId === item.id
                    ? "text-primary"
                    : "text-on-surface hover:text-primary"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
