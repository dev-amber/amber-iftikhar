
import React from "react";
import { Link } from "react-router-dom";
import { portfolio } from "../data/portfolio";

function ProjectRow({ project, index }) {
  return (
    <article
      className={`flex flex-col gap-6 lg:items-center lg:gap-10 ${
        index % 2 === 0
          ? "lg:flex-row"
          : "lg:flex-row-reverse"
      }`}
    >
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        className="h-auto w-full rounded-sm border border-outline-variant lg:w-1/2"
      />

      <div className="w-full lg:w-1/2">
        <h3 className="text-2xl font-semibold tracking-tight text-on-surface">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-on-surface-variant">
          {project.description}
        </p>

        <ul
          aria-label={`${project.title} technologies`}
          className="mt-5 flex flex-wrap gap-2"
        >
          {project.tech.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-outline-variant px-2.5 py-1 text-xs text-on-surface-variant"
            >
              {technology}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-primary transition-colors hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Live demo
            </a>
          )}

          <Link
            to={`/projects/${project.slug}`}
            className="text-sm font-semibold text-on-surface-variant transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Case Study
          </Link>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-24 border-b border-outline-variant px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Centered Projects Heading */}
        <div className="mb-12 flex flex-col items-center text-center">
          <h2
            id="projects-title"
            className="text-3xl font-semibold tracking-[-0.04em] text-on-surface sm:text-4xl"
          >
            Projects
          </h2>

          <p className="mt-3 font-mono text-xs text-on-surface-variant">
            {String(portfolio.projects.length).padStart(2, "0")} projects
          </p>
        </div>

        {/* Projects List */}
        <div className="flex flex-col gap-16 lg:gap-24">
          {portfolio.projects.map((project, index) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
