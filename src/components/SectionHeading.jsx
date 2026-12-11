import React from "react";

function SectionHeading({ id, eyebrow, title, description }) {
  return (
    <header className="mb-9 max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.04em] text-on-surface sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-sm leading-7 text-on-surface-variant sm:text-base">
          {description}
        </p>
      )}
    </header>
  );
}

export default SectionHeading;
