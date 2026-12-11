import React from "react";
import { ArrowDownRight, Download, Link2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { portfolio } from "../data/portfolio";
import profileImage from "../Assets/profile1.jpeg";

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
};

const resumeHref = portfolio.resume || "/resume-ambernaz.pdf";

function Hero() {
  // Email is removed from the links list.
  const socialLinks = portfolio.socialLinks.filter(
    (social) => social.icon !== "mail"
  );

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="scroll-mt-24 border-b border-outline-variant px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24 lg:px-10 lg:pb-24 lg:pt-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(16rem,0.7fr)] lg:gap-16">
          {/* LEFT SIDE - TEXT */}
          <div className="order-2 lg:order-1">
            <p className="mb-4 text-sm font-semibold tracking-wide text-primary">
              {portfolio.role}
            </p>

            <h1
              id="hero-title"
              className="max-w-4xl text-4xl font-semibold leading-[1.1] tracking-[-0.05em] text-on-surface sm:text-5xl lg:text-6xl"
            >
              I build web applications that turn ideas into working solutions.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-on-surface-variant sm:text-xl">
              {portfolio.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {/* Main button */}
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-on-primary transition-opacity hover:opacity-90"
              >
                View my work
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>

              {/* Second button */}
              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-outline-variant px-5 py-3 text-sm font-semibold text-on-surface transition-colors hover:border-primary hover:text-primary"
              >
                <Download size={16} aria-hidden="true" />
                Resume
              </a>
            </div>

            <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.icon] || Link2;

                return (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="inline-flex items-center gap-2 text-sm text-on-surface-variant transition-colors hover:text-primary"
                    >
                      <Icon size={16} aria-hidden="true" />
                      <span>{social.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* RIGHT SIDE - PROFILE IMAGE */}
          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full bg-primary/10 blur-xl"
              />
              <img
                src={profileImage}
                alt="Amber Iftikhar, full stack developer"
                width={320}
                height={320}
                loading="eager"
                className="relative aspect-square h-48 w-48 rounded-full border-4 border-surface object-cover object-top shadow-lg ring-2 ring-outline-variant sm:h-60 sm:w-60 lg:h-72 lg:w-72"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;