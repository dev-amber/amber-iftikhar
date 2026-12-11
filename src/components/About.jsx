
import React from "react";
import { portfolio } from "../data/portfolio";

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-24 border-b border-outline-variant px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Centered About Heading */}
        <div className="mb-12 flex flex-col items-center text-center">
          <h2
            id="about-title"
            className="text-4xl font-bold tracking-tight text-on-surface sm:text-5xl lg:text-6xl"
          >
            About
          </h2>

          <p className="mt-3 text-base text-on-surface-variant sm:text-lg">
            A little about mee
          </p>
        </div>

        {/* About Content */}
        <div className="mx-auto max-w-4xl">

          {/* Personal Introduction */}
          <div>
            <p className="text-lg leading-8 text-on-surface-variant sm:text-xl sm:leading-9">
              {portfolio.about.story}
            </p>
          </div>

          {/* Fellowship Experience */}
          <div className="mt-10 border-l-2 border-primary pl-6">
            <h3 className="mb-3 text-xl font-semibold text-on-surface">
              Fellowship Experience
            </h3>

            <p className="text-sm leading-7 text-on-surface-variant sm:text-base">
              {portfolio.about.storyPrompt}
            </p>
          </div>

          {/* Technical Focus */}
          <div className="mt-8">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-on-surface-variant">
              Focus Area
              <span className="ml-3 text-primary">
                {portfolio.about.focusArea}
              </span>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
