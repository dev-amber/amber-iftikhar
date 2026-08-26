import React from "react";

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/ambernaz1000?igsh=MXNrM2p2d3Bwd2czZA==",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <rect
          x="3.5"
          y="3.5"
          width="17"
          height="17"
          rx="5"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle
          cx="12"
          cy="12"
          r="4.2"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
      </svg>
    ),
  },

  {
    name: "Email",
    href: "https://mail.google.com/mail/u/0/?fs=1&to=ambernaz1000@gmail.com&tf=cm",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <rect
          x="3.5"
          y="5.5"
          width="17"
          height="13"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M4.5 7l7.5 6 7.5-6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },

  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/amber-iftikhar/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path d="M6.5 8.5H3.5V20h3V8.5ZM5 4C4 4 3.2 4.8 3.2 5.8S4 7.6 5 7.6s1.8-.8 1.8-1.8S6 4 5 4ZM20.5 13.4c0-3.1-1.7-4.9-4.3-4.9-1.3 0-2.2.7-2.7 1.4V8.5h-3V20h3v-6.2c0-1.6.3-2.7 2-2.7 1.6 0 1.7 1.5 1.7 2.8V20h3v-6.6Z" />
      </svg>
    ),
  },

  {
    name: "Discord",
    href: "https://discord.com/users/amber079967",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path
          d="M8.2 15.5c-.7 0-1.2-.5-1.2-1.2v-.5c0-.7.5-1.2 1.2-1.2h7.6c.7 0 1.2.5 1.2 1.2v.5c0 .7-.5 1.2-1.2 1.2h-7.6Zm-1.8-6.5c0-1.3 1-2.4 2.3-2.4h8.8c1.3 0 2.3 1.1 2.3 2.4v6.2c0 1.3-1 2.4-2.3 2.4H9.7l-2.2 2.5c-.3.4-.9.1-.9-.4V15.5h-.7c-1.3 0-2.3-1.1-2.3-2.4V9Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },

  {
    name: "GitHub",
    href: "https://github.com/dev-amber/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 0 1.5 1 1 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.3-4.5-1.1-4.5-4.8 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.7 9.7 0 0 1 5.1 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.7-2.3 4.5-4.5 4.8.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="pt-8 pb-16 text-center">
      <div className="flex flex-col items-center gap-8">

        {/* Contact Heading */}
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80">
            Get in Touch
          </p>

          <h2 className="mt-2 text-3xl font-bold text-on-surface md:text-4xl">
            Contact Me
          </h2>
        </div>

        {/* Social Links */}
        <div className="grid w-full max-w-5xl grid-cols-2 items-stretch justify-center gap-4 md:grid-cols-5">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit my ${social.name}`}
              className="group flex flex-col items-center justify-center gap-4 rounded-xl border border-white/10 bg-surface-container/70 p-6 text-center transition-all duration-200 hover:border-primary/40 hover:bg-surface-container-high hover:shadow-lg hover:shadow-primary/20"
            >
              {/* Centered Icon */}
              <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 to-primary/5 text-primary transition-all duration-200 group-hover:scale-110 group-hover:from-primary/20 group-hover:to-primary/10">
                <div className="flex h-8 w-8 items-center justify-center">
                  {social.icon}
                </div>
              </div>

              {/* Social Name */}
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-on-surface">
                {social.name}
              </p>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}