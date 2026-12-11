
import React from "react";
import { GraduationCap } from "lucide-react";
import { portfolio } from "../data/portfolio";

function Education() {
  const educationList = portfolio.education;

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="scroll-mt-24 border-b border-outline-variant px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Centered Education Heading */}
        <div className="mb-12 flex flex-col items-center text-center">
          <h2
            id="education-title"
            className="text-4xl font-bold tracking-tight text-on-surface sm:text-5xl lg:text-6xl"
          >
            Education
          </h2>

          <p className="mt-3 text-base text-on-surface-variant sm:text-lg">
            My academic background
          </p>
        </div>

        {/* Education Timeline */}
        <ol className="mx-auto max-w-3xl space-y-10">
          {educationList.map((item, index) => (
            <li
              key={item.id || index}
              className="relative grid gap-4 border-l border-outline-variant pb-2 pl-7 sm:grid-cols-[7rem_1fr] sm:gap-8"
            >
              <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" />

              <p className="font-mono text-xs text-primary">
                {item.date}
              </p>

              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold leading-7 text-on-surface sm:text-xl">
                    {item.title}
                  </h3>

                  <GraduationCap
                    size={21}
                    strokeWidth={1.7}
                    className="mt-1 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-2 text-sm text-on-surface-variant">
                  {item.institution}
                </p>

                {item.description && (
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-on-surface-variant">
                    {item.description}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>

      </div>
    </section>
  );
}

export default Education;
