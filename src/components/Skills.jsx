
import React from "react";
import { portfolio } from "../data/portfolio";

function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-24 border-b border-outline-variant px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 text-center">
          <h2
            id="skills-title"
            className="text-4xl font-bold tracking-tight text-on-surface sm:text-5xl lg:text-6xl"
          >
            Skills
          </h2>

          <p className="mt-3 text-base text-on-surface-variant sm:text-lg">
            Technologies and tools I work with
          </p>
        </div>

        {/* Skills Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((group, index) => (
            <div
              key={group.title}
              className="rounded-xl border border-outline-variant bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg"
            >
              {/* Card Number */}
              <div className="mb-6 flex items-center justify-between">
                <span className="text-sm font-mono text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="h-2 w-2 rounded-full bg-primary" />
              </div>

              {/* Category */}
              <h3 className="mb-5 text-xl font-semibold text-on-surface">
                {group.title}
              </h3>

              {/* Individual Skills */}
              <div className="flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-outline-variant px-3 py-2 text-sm text-on-surface-variant transition-colors hover:border-primary hover:bg-primary hover:text-on-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
