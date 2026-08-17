import React from 'react';

export default function About() {
  return (
    <section id="about" className="my-section scroll-mt-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-center">

        {/* Image - Left Side */}
        <div className="flex items-center justify-center">
          <div className="glass-panel rounded-xl p-6 w-full flex items-center justify-center">
            <div className="relative w-56 h-56 md:w-72 md:h-72 animate-float">

              <img
                src="/profile.jpg"
                alt="Amber Iftikhar"
                className="w-full h-full object-cover rounded-xl shadow-lg"
                onError={(e) => {
                  e.currentTarget.classList.add('hidden');
                }}
              />

              <div className="absolute inset-0 rounded-xl bg-surface/10 flex items-center justify-center pointer-events-none">
                <span className="text-on-surface-variant">
                  Image space
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* About Text - Right Side */}
        <div className="glass-panel rounded-xl p-lg">
          <div className="text-on-surface-variant space-y-5">
            <p>
              I'm <strong>Amber Iftikhar</strong>, a Computer Science graduate
and aspiring <strong>Full-Stack Developer</strong>, passionate
about building modern, responsive, and scalable web applications.
            </p>

            <p>
              I've built full-stack applications using React.js, Node.js,
              Express.js, MongoDB, and REST APIs. Through projects such as
              <strong> Mentolytics</strong>,{' '}
              <strong>MultiVendor E-Shop</strong>, and{' '}
              <strong>MERN Real Estate</strong>, I've worked across frontend
              development, backend APIs, database integration, authentication,
              and deployment.
            </p>

            <div>
              <h4 className="font-label-md text-label-md text-secondary">
                Education
              </h4>

              <p className="font-label-sm text-label-sm text-on-surface-variant mt-2">
                <strong>BS Computer Science</strong>
              </p>

              <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">
                University of Education, Township Campus, Lahore
              </p>

              <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">
                2022 – 2026
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}