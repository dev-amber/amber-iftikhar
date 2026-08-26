import React from "react";

export default function About() {
  return (
    <section id="about" className="my-section scroll-mt-24">
      <div className="mx-auto max-w-4xl">

        {/* Section Heading */}
        <div className="mb-8 text-center">
          <p className="font-label-sm text-label-sm tracking-[0.2em] text-secondary uppercase">
            About Me
          </p>

          <h2 className="mt-2 text-3xl font-bold text-on-surface md:text-4xl">
            Get to Know Me
          </h2>
        </div>

        {/* About Content */}
        <div className="glass-panel rounded-2xl p-6 text-center md:p-10">
          <div className="space-y-5 leading-7 text-on-surface-variant">

            <p>
              I'm{" "}
              <strong className="text-on-surface">
                Amber Iftikhar
              </strong>
              , a Computer Science graduate and aspiring{" "}
              <strong className="text-on-surface">
                Full-Stack Developer
              </strong>
              , passionate about building modern, responsive, and scalable
              web applications.
            </p>

            <p>
              I have hands-on experience with{" "}
              <strong className="text-on-surface">
                React.js, Node.js, Express.js, MongoDB, and REST APIs
              </strong>
              . I've worked on projects such as{" "}
              <strong className="text-on-surface">
                Mentolytics
              </strong>
              ,{" "}
              <strong className="text-on-surface">
                MultiVendor E-Shop
              </strong>
              , and{" "}
              <strong className="text-on-surface">
                Prescripto
              </strong>
              , gaining experience in frontend development, backend APIs,
              database integration, authentication, and deployment.
            </p>

            <p>
              I enjoy solving programming problems and continuously improving
              my skills in{" "}
              <strong className="text-on-surface">
                Data Structures & Algorithms
              </strong>
              . I'm eager to contribute to real-world software projects and
              grow as a professional software engineer.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}