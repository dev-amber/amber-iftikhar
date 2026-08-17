import React from 'react'

const Icon = ({ name }) => {
  switch (name) {
    case 'html':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M1.5 0h21l-1.91 21.53L12 24l-8.59-2.47L1.5 0z" fill="#E44D26" />
          <path d="M3.2 4.5h17.6l-.39 4.39H3.59L3.2 4.5z" fill="#F16529" />
        </svg>
      )
    case 'css':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M1.5 0h21l-1.91 21.53L12 24l-8.59-2.47L1.5 0z" fill="#264DE4" />
          <path d="M3.2 4.5h17.6l-.39 4.39H3.59L3.2 4.5z" fill="#2965F1" />
        </svg>
      )
    case 'js':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect width="24" height="24" rx="2" fill="#F7DF1E" />
          <path d="M7 17l1.2-.8c.6 1 1.4 1.7 2.8 1.7 1.2 0 2-0.6 2-1.5 0-1-0.8-1.3-2.2-1.9l-.8-.3c-2.3-.9-3.8-2-3.8-4.3 0-2.1 1.6-3.7 4.1-3.7 1.8 0 3.1.6 4 2l-1.1.7c-.6-1-1.3-1.4-2.8-1.4-1.3 0-2.1.8-2.1 1.4 0 1 .8 1.4 2.6 2l.8.3c2.7 1 4.1 2.2 4.1 4.8 0 2.8-2.2 4.4-5.1 4.4-2.9 0-4.8-1.4-5.7-3.2z" fill="#000" />
        </svg>
      )
    case 'react':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1" fill="none">
            <ellipse rx="6" ry="2" transform="translate(12 12) rotate(0)" />
            <ellipse rx="6" ry="2" transform="translate(12 12) rotate(60)" />
            <ellipse rx="6" ry="2" transform="translate(12 12) rotate(120)" />
          </g>
        </svg>
      )
    case 'node':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden>
          <path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" fill="#3C873A" />
        </svg>
      )
    case 'mongodb':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden>
          <path d="M12 2s4 1 5 4c0 0 1 2-1 4 0 0-2 2-4 2s-4-2-4-2c-2-2-1-4-1-4 1-3 5-4 5-4z" fill="#47A248" />
        </svg>
      )
    case 'docker':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden>
          <path d="M2 13h20v6H2z" fill="#0db7ed" />
          <path d="M6 10h3v3H6zM10 9h3v4h-3zM14 8h3v5h-3z" fill="#0db7ed" />
        </svg>
      )
    case 'git':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden>
          <path d="M12 2l7 7-7 7-7-7 7-7z" fill="#F05032" />
        </svg>
      )
    default:
      return null
  }
}

const Badge = ({ name, icon }) => (
  <span className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container/30 text-on-surface rounded-full font-label-sm text-label-sm border border-outline/20">
    {icon && <Icon name={icon} />}
    <span>{name}</span>
  </span>
)

export default function Skills() {
  const cards = [
    {
      title: 'Frontend',
      items: [
        { name: 'HTML5'},
        { name: 'CSS3'},
        { name: 'React Native' },
        { name: 'React.js' },
        { name: 'Tailwind CSS' },
        { name: 'Redux Toolkit' },
      ],
    },
    {
      title: 'Backend',
      items: [
        { name: 'Node.js'},
        { name: 'Express.js' },
        { name: 'REST APIs' },
        { name: 'JWT Authentication' },
        { name: 'JavaScript' },
        { name: 'Socket.IO' },
      ],
    },
    {
      title: 'Database',
      items: [
        { name: 'MongoDB' },
        { name: 'MySQL' },
      ],
    },
    {
      title: 'DevOps & Cloud',
      items: [
        { name: 'Git & GitHub' },
        { name: 'Docker'},
        { name: 'AWS' },
        { name: 'Vercel' },
      ],
    },
  ]

  return (
    <section id="skills" className="my-section">
      <div className="mb-6">
        <h2 className="font-headline-md  text-center text-headline-md text-on-surface">Technical Skills</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className="glass-panel rounded-xl p-6 transform transition-transform duration-300 hover:scale-105 hover:shadow-xl"
          >
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">{card.title}</h3>

            <div className="flex flex-wrap gap-3">
              {card.items.map((it) => (
                <Badge key={it.name} name={it.name} icon={it.icon} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
