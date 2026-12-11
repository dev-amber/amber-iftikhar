import React from "react";
import { ArrowUp } from "lucide-react";
import { portfolio } from "../data/portfolio";

const footerLinks = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  return (
    <footer className="border-t border-outline-variant px-5 py-6 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-4 text-center lg:grid-cols-[1fr_auto_1fr]">
        {/* Left: all links */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap justify-center gap-x-5 gap-y-2 lg:justify-start"
        >
          {footerLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs text-on-surface-variant transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Center: rights reserved */}
        <p className="text-xs text-on-surface-variant">
          © {new Date().getFullYear()}{" "}
          <a
            href="#home"
            className="font-semibold text-on-surface transition-colors hover:text-primary"
          >
            {portfolio.name}
          </a>
          . All rights reserved.
        </p>

        {/* Right: back to top */}
        <a
          href="#home"
          className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-on-surface transition-colors hover:text-primary lg:justify-self-end"
        >
          Back to top
          <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

export default Footer;