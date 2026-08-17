import React from 'react';
import Typewriter from 'typewriter-effect';

export default function Hero() {
  return (
    <header
      id="home"
      className="pt-20 pb-xl border-b border-outline-variant/20 mb-xl flex flex-col items-center text-center gap-md"
    >
      <h1 className="font-display text-display text-gradient">
        Hi, I'm Amber Iftikhar
      </h1>

      <p className="font-headline-md text-headline-md text-on-surface mt-2">
        <Typewriter
          options={{
            strings: [
              'Software Engineer',
              'Tech Enthusiast',
              'Curious to learn new things',
            ],
            autoStart: true,
            loop: true,
            deleteSpeed: 50,
          }}
        />
      </p>

      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-sm">
        I build modern, responsive, and scalable web applications using React, Node.js, Express, and MongoDB, with a focus on clean code and practical solutions.
      </p>

      <div className="flex flex-wrap justify-center gap-md mt-md">
        <a
          className="inline-flex items-center gap-xs bg-surface-container-high border border-outline-variant hover:border-primary px-4 py-2 rounded-lg text-on-surface transition-colors duration-200 font-label-md"
          href="#projects"
        >
          <span className="material-symbols-outlined text-[18px]">
           
          </span>
          View My Projects
        </a>

        <a
          className="inline-flex items-center gap-xs bg-gradient-to-r from-primary to-inverse-primary text-on-primary px-4 py-2 rounded-lg transition-all duration-200 hover:shadow-lg border-t border-white/20 font-label-md"
          href="/Amber-Naz-Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="material-symbols-outlined text-[18px]">
           
          </span>
          Download Resume
        </a>
      </div>
    </header>
  );
}