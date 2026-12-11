import React from "react";
import {
  FaDiscord,
  FaEnvelope,
  FaInstagram,
  FaLinkedin,
  FaMedium,
  FaGithub,
} from "react-icons/fa";
import { portfolio } from "../data/portfolio";

const FALLBACK_LINKS = {
  instagram: "https://www.instagram.com/ambernaz1000",
  medium: "https://medium.com/@ambernaz1000",
  linkedin: "https://www.linkedin.com/in/amber-iftikhar/",
  discord: "https://discord.com/users/amber079967",
  github: "https://github.com/dev-amber",
};

const channels = [
  { key: "instagram", name: "Instagram", Icon: FaInstagram },
  { key: "medium", name: "Medium", Icon: FaMedium },
  { key: "linkedin", name: "LinkedIn", Icon: FaLinkedin },
  { key: "discord", name: "Discord", Icon: FaDiscord },
  { key: "github", name: "GitHub", Icon: FaGithub },
  { key: "email", name: "Email", Icon: FaEnvelope },
];

function getHref(key) {
  const found = portfolio.socialLinks?.find((item) => item.icon === key);
  if (key === "email") {
    const email = portfolio.email || "ambernaz1000@gmail.com";
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
  }
  return found?.href || FALLBACK_LINKS[key];
}

const iconButton =
  "flex h-14 w-14 items-center justify-center rounded-full border border-outline-variant bg-surface text-on-surface transition-colors hover:border-primary hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2";

function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <h2
          id="contact-title"
          className="text-4xl font-semibold tracking-[-0.045em] text-on-surface sm:text-5xl lg:text-6xl"
        >
          Let’s connect.
        </h2>

        <p className="mt-5 max-w-md text-base leading-7 text-on-surface-variant">
          I’m open to internships and entry-level roles. Send me an email or
          find me on any of the platforms below.
        </p>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {channels.map(({ key, name, Icon }) => (
            <li key={key}>
              <a
                href={getHref(key)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className={iconButton}
              >
                <Icon size={22} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Contact;