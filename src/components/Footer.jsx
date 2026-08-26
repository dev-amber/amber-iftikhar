import React from "react";
import { useTheme } from "../context/ThemeContext";

export default function Footer() {
  const { theme, toggleTheme } = useTheme();

  return (
    <footer className="relative border-t border-outline/20 bg-surface-container-lowest px-4 py-6">
      
      {/* Theme Toggle - Left */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${
          theme === "dark" ? "light" : "dark"
        } mode`}
        className="absolute left-4 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-outline-variant/30 bg-surface-container text-on-surface transition-all duration-200 hover:border-primary/40 hover:text-primary active:scale-95 sm:left-6"
      >
        {theme === "dark" ? (
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 3v1m6.364 1.636l-.707.707M21 12h-1m1.364 6.364l-.707-.707M12 21v-1m-6.364-1.636l.707-.707M3 12h1M4.636 4.636l.707.707"
            />
          </svg>
        ) : (
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
        )}
      </button>

      {/* Copyright - Always Centered */}
      <p className="w-full text-center text-xs leading-5 text-on-surface-variant sm:text-sm">
        © 2026 Amber Iftikhar. All rights reserved.
      </p>

    </footer>
  );
}