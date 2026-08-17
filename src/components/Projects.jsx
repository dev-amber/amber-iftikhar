import React from "react";
import { PORTFOLIO_URL } from "../contants/links";
import MulMart from "../Assets/MulMart.png";
import mento from "../Assets/mento.jpeg";
import Prescripto from "../Assets/Prescripto.png";

const projects = [
  {
    id: "MulMart",
    title: "MulMart",
    category: "Multi-Vendor E-Commerce",
    description:
   "MulMart is a full-featured multi-vendor e-commerce platform built with React, allowing vendors to manage products and customers to browse, search, and purchase items. Features include authentication, vendor dashboards, cart, wishlist, and responsive design.",
      image: MulMart,
   tech: ["Html" ,
      "JavaScript",
      "CSS",
      "React",
      "Redux",
      "Express",
      "MongoDB",
      "Node.js",
      "Vercel"],
    
    accent:
      "from-violet-500/30 via-indigo-500/20 to-sky-500/10",
    live: PORTFOLIO_URL,
    caseStudy: "/Project-Details/MulMart",
  },

  {
    id: "Mentolytics",
    title: "Mentolytics",
    category: "Mentolytics",
    description:
      "Mentolytics is an AI-powered cross-platform mobile application that combines mental wellbeing with academic growth. It provides mood tracking, AI insights, real-time mentorship, task management, and analytics for students, mentors, and educational institutions.",
    image:mento,
      tech: [ "React",
      "TypeScript",
      "Tailwind CSS",
      "Socket.io",
      "MongoDB",
      "Express",
      "Node.js",
      "TbZodiacGemini"],
    accent:
      "from-cyan-500/25 via-sky-500/15 to-indigo-500/10",
    live: "null",
    caseStudy: "/Project-Details/Mentolytics",
  },

  {
    id: "Prescripto",
    title: "Prescripto",
    category: "Productivity",
    description:
      "Prescripto is a web-based doctor appointment platform that allows patients to easily find doctors and book appointments online. It includes appointment scheduling, doctor availability management, and a user-friendly interface for a seamless booking experience.",
      image: Prescripto,
      tech: ["Html", "Css", "React", "Express", "MongoDB", "Node.js", "Vercel"],
    accent:
      "from-pink-500/25 via-rose-500/15 to-orange-500/10",
    live: "https://prescripto-khaki.vercel.app/",
    caseStudy: "/Project-Details/Prescripto",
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
    "inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-all duration-200";

  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={
        href.startsWith("http")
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
    <section id="projects" className="my-section py-20">
      {/* Section Header */}
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
        
          <h2 className="mt-2 text-3xl  font-bold text-on-surface md:text-4xl">
            Projects
          </h2>
        </div>

        
      </div>

      {/* Projects Grid */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-surface-container/80 shadow-[0_10px_30px_rgba(15,23,42,0.25)] transition-transform duration-300 hover:-translate-y-1 hover:border-primary/30"
          >
            {/* Project Image */}
            <div
              className={`relative h-52 overflow-hidden bg-gradient-to-br ${project.accent}`}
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
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  {project.category}
                </div>

                <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-emerald-300">
                  Live
                </div>
              </div>
            </div>

            {/* Project Content */}
            <div className="space-y-5 p-5">
              {/* Title + Description */}
              <div>
                <h3 className="text-2xl font-semibold text-on-surface">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                  {project.description}
                </p>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex items-center gap-3 pt-1">
                <ProjectAction
                  href={project.live}
                  label="Live Demo"
                  variant="primary"
                  icon={<IconPlay />}
                />

                <ProjectAction
                  href={project.caseStudy}
                  label="Case Study"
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