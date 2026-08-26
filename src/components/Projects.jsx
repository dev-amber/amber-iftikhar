import React from "react";
import { PORTFOLIO_URL } from "../contants/links";
import MulMart from "../Assets/MulMart.png";
import mento from "../Assets/mento.png";
import Prescripto from "../Assets/Prescripto.png";

const projects = [
  {
    id: "MulMart",
    title: "MulMart",
    category: "Web",
    image: MulMart,
    tech: [
      "HTML",
      "JavaScript",
      "CSS",
      "React",
      "Redux",
      "Express",
      "MongoDB",
      "Node.js",
      "Vercel",
    ],
    accent:
      "from-violet-500/30 via-indigo-500/20 to-sky-500/10",
    live: PORTFOLIO_URL,
    caseStudy: "/Project-Details/MulMart",
  },

  {
    id: "Prescripto",
    title: "Prescripto",
    category: "Web",
    image: Prescripto,
    tech: [
      "HTML",
      "CSS",
      "React",
      "Express",
      "MongoDB",
      "Node.js",
      "Vercel",
      "JavaScript",
    ],
    accent:
      "from-pink-500/25 via-rose-500/15 to-orange-500/10",
    live: "https://prescripto-khaki.vercel.app/",
    caseStudy: "/Project-Details/Prescripto",
  },

  {
    id: "Mentolytics",
    title: "Mentolytics",
    category: "FYP",
    image: mento,
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Socket.io",
      "MongoDB",
      "Express",
      "Node.js",
      "Gemini",
    ],
    accent:
      "from-cyan-500/25 via-sky-500/15 to-indigo-500/10",
    live: "https://drive.google.com/file/d/1jVwj48jMQAWXzGkU5zR241xnayqdbHe4/view?usp=drive_link",
    caseStudy: "/Project-Details/Mentolytics",
  },
];

function IconPlay() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path
        d="M8 6.5v11l9-5.5-9-5.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function IconArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path
        d="M7 17 17 7M8 7h9v9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProjectAction({ href, label, variant, icon }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-all duration-200";

  return (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={
        href?.startsWith("http")
          ? "noopener noreferrer"
          : undefined
      }
      className={`${base} ${
        variant === "primary"
          ? "border-primary/40 bg-primary/10 text-on-surface hover:bg-primary/20"
          : "border-white/10 bg-surface-container text-on-surface-variant hover:border-primary/40 hover:text-on-surface"
      }`}
    >
      {icon}
      <span>{label}</span>
    </a>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="px-4 pt-16 pb-8 sm:px-6 md:px-8 md:pt-20"
    >
      {/* Section Header */}
      <div className="mb-8 flex flex-col items-center">
        <h2 className="text-center text-3xl font-bold text-on-surface md:text-4xl">
          Projects
        </h2>
      </div>

      {/* Projects Grid */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-surface-container/80 shadow-[0_10px_30px_rgba(15,23,42,0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/30"
          >
            {/* Project Image */}
            <div
              className={`relative h-44 overflow-hidden bg-gradient-to-br sm:h-48 md:h-52 ${project.accent}`}
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-slate-800 to-slate-900" />
              )}

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              {/* Category + Live */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-5">
                <div className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  {project.category}
                </div>

                {project.live && (
                  <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-emerald-300">
                    Live
                  </div>
                )}
              </div>
            </div>

            {/* Project Content */}
            <div className="p-4 sm:p-5">
              {/* Title */}
              <h3 className="text-xl font-semibold text-on-surface sm:text-2xl">
                {project.title}
              </h3>

              {/* Technologies */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-primary/20 bg-primary/5 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.08em] text-primary sm:px-2.5 sm:text-[10px]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {project.live && (
                  <ProjectAction
                    href={project.live}
                    label="Live Demo"
                    variant="primary"
                    icon={<IconPlay />}
                  />
                )}

                <ProjectAction
                  href={project.caseStudy}
                  label="Description"
                  icon={<IconArrow />}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}