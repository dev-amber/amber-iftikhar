import React from 'react'

export default function ProjectCard({ id, title, subtitle, description }) {
  return (
    <div className="glass-panel p-lg rounded-xl">
      <div className="w-full h-40 bg-surface-container-highest rounded mb-4 flex items-center justify-center">Image placeholder</div>
      <h3 className="font-headline-md text-headline-md text-on-surface">{title}</h3>
      {subtitle && <p className="text-on-surface-variant font-label-sm">{subtitle}</p>}
      {description && <p className="mt-2 text-on-surface-variant text-body-md">{description}</p>}
      <div className="mt-4 flex gap-2">
        <a className="px-3 py-2 bg-surface-container text-on-surface rounded" href={id ? `#${id}` : '#'}>Case Study</a>
        <a className="px-3 py-2 bg-primary text-on-primary rounded" href="#">Live</a>
      </div>
    </div>
  )
}
