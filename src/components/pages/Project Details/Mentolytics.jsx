import React from "react";
import { Link } from "react-router-dom";

import mentodb from "../../../Assets/mentodb.png";
import mentosys from "../../../Assets/mentosys.png";

const MentolyticsCaseStudy = () => {
  return (
    <div className="min-h-screen bg-background text-on-surface">
      <div className="mx-auto max-w-6xl px-4 py-8 pt-8 md:px-8 lg:px-12">

        {/* Go Back */}
        <Link
          to="/#projects"
          className="mb-6 inline-flex items-center rounded-md border border-outline-variant/50 bg-surface-container-low px-4 py-2 text-sm text-on-surface-variant transition hover:border-secondary hover:text-on-surface"
        >
          ← Back to projects
        </Link>

        {/* Header */}
        <header className="mb-6 rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6 md:p-8">
          <p className="mb-4 font-label-sm text-label-sm uppercase tracking-[0.18em] text-secondary">
            Final year project / case study
          </p>

          <h1 className="text-3xl font-bold text-on-surface md:text-5xl">
            Mentolytics
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-7 text-on-surface-variant md:text-lg">
            <strong>Mentolytics</strong> is an innovative cross-platform
            mobile application that bridges emotional intelligence with
            academic growth. It's an AI-powered ecosystem designed for
            students, mentors, and educational institutions to collaboratively
            support mental wellbeing and academic performance. By combining
            real-time mentorship, mood tracking, and intelligent AI insights,
            Mentolytics creates a holistic environment where emotional health
            and academic success go hand-in-hand.
          </p>
        </header>

        {/* Overview */}
        <section className="mb-10 grid gap-px overflow-hidden rounded-xl border border-outline-variant/40 bg-outline-variant/30 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [
              "Overview",
              "A cross-platform support system for student wellbeing and academic performance.",
            ],
            [
              "Problem",
              "Students and mentors lacked one connected place for emotional and academic signals.",
            ],
            [
              "Solution",
              "Real-time mentorship, mood tracking, role-based dashboards, and AI-assisted insights.",
            ],
            [
              "Deployment",
              "React Native and Expo clients connected to Node.js, Express, MongoDB, and Gemini services.",
            ],
          ].map(([title, description]) => (
            <div key={title} className="bg-surface-container p-5">
              <p className="font-label-sm text-label-sm text-secondary">
                {title}
              </p>

              <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                {description}
              </p>
            </div>
          ))}
        </section>

        {/* Demo Walkthrough */}
        <section className="mb-6 rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-4 text-2xl font-semibold text-on-surface">
            Demo Walkthrough
          </h2>

          <div className="overflow-hidden rounded-lg border border-outline-variant/40">
            <iframe
              width="100%"
              height="420"
              src="https://www.youtube.com/embed/V6pkNlhkETE"
              title="Mentolytics Demo"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full"
            />
          </div>
        </section>

        {/* API Architecture */}
        <section className="mb-6 rounded-2xl border border-outline-variant/30 bg-surface-container/70 p-6 md:p-8">
          <p className="font-label-sm text-label-sm text-secondary">
            API ARCHITECTURE
          </p>

          <h2 className="mt-2 text-2xl font-semibold text-on-surface">
            A service layer built for live collaboration.
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-on-surface-variant">
            The API layer uses Node.js and Express for authentication,
            role-based access, student and mentor workflows, mood entries,
            tasks, messages, and AI insight requests. Socket.io extends the
            API with live chat and event updates while MongoDB persists the
            domain data.
          </p>
        </section>

        {/* Frontend + Backend */}
        <section className="mb-6 grid gap-6 md:grid-cols-2">

          {/* Frontend */}
          <div className="rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">
              Frontend (Mobile & Web)
            </h3>

            <ul className="space-y-3 text-on-surface-variant">
              <li>• Expo (React Native + Web)</li>
              <li>• Expo Router (File-based routing)</li>
              <li>• NativeWind (Tailwind CSS)</li>
              <li>• Reanimated & Gesture Handler</li>
              <li>• Socket.io-client (Real-time)</li>
              <li>• React Context (State Management)</li>
            </ul>
          </div>

          {/* Backend */}
          <div className="rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">
              Backend
            </h3>

            <ul className="space-y-3 text-on-surface-variant">
              <li>• Node.js + Express (ESM)</li>
              <li>• MongoDB & Mongoose</li>
              <li>• Socket.io (WebSockets)</li>
              <li>• Google Gemini AI (LLM)</li>
              <li>• Nodemailer (Email Service)</li>
              <li>• Node-cron (Task Scheduling)</li>
              <li>• JWT (Authentication)</li>
            </ul>
          </div>
        </section>

        {/* Key Features + Challenges */}
        <section className="mb-6 grid gap-6 md:grid-cols-2">

          {/* Key Features */}
          <div className="rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">
              Key Features
            </h3>

            <ul className="space-y-3 text-on-surface-variant">
              <li>• Real-time chat between students and mentors</li>
              <li>• AI-powered mood tracking and emotional insights</li>
              <li>• Personalized academic recommendations</li>
              <li>• Multi-role dashboards (Student, Mentor, Admin)</li>
              <li>• Cross-platform support (Mobile and Web)</li>
              <li>• Automated email notifications and reminders</li>
            </ul>
          </div>

          {/* Challenges */}
          <div className="rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">
              Challenges & Solutions
            </h3>

            <ul className="space-y-3 text-on-surface-variant">
              <li>
                • Real-time sync across platforms using Socket.io and React
                Context
              </li>

              <li>
                • Emotion analysis accuracy with Google Gemini AI fine-tuning
              </li>

              <li>
                • Cross-platform code sharing with Expo and monorepo structure
              </li>

              <li>
                • Scalable database design with MongoDB indexing
              </li>

              <li>
                • Privacy and security for sensitive emotional data with
                encryption
              </li>
            </ul>
          </div>
        </section>

        {/* My Contributions */}
        <section className="mb-6 rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-4 text-2xl font-semibold text-on-surface">
            My Contributions
          </h2>

          <p className="mb-5 leading-7 text-on-surface-variant">
            I contributed primarily to the frontend development of Mentolytics
            and also worked on selected backend functionalities, helping build
            a responsive, real-time, and user-friendly platform.
          </p>

          <div className="grid gap-6 md:grid-cols-2">

            {/* Frontend Contributions */}
            <div className="rounded-xl border border-outline-variant/30 bg-surface-container-high/50 p-5">
              <h3 className="mb-4 text-xl font-semibold text-on-surface">
                Frontend Development
              </h3>

              <ul className="space-y-3">
                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Developed responsive mobile and web interfaces using React
                  Native and Expo.
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Built reusable UI components using NativeWind and Tailwind
                  CSS.
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Implemented navigation and screen flows using Expo Router.
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Integrated frontend components with backend APIs.
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Worked with real-time features using Socket.io-client.
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Focused on creating a consistent and user-friendly
                  experience across mobile and web platforms.
                </li>
              </ul>
            </div>

            {/* Backend Contributions */}
            <div className="rounded-xl border border-outline-variant/30 bg-surface-container-high/50 p-5">
              <h3 className="mb-4 text-xl font-semibold text-on-surface">
                Backend Contributions
              </h3>

              <ul className="space-y-3">
                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Contributed to backend development using Node.js and
                  Express.js.
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Worked with MongoDB and Mongoose for data management.
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Assisted with API development and frontend-backend
                  integration.
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Contributed to real-time communication functionality using
                  Socket.io.
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Worked with authentication and backend application logic.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Core Functionalities */}
        <section className="mb-6">
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-on-surface md:text-3xl">
              Core Functionalities
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

            {/* Student Features */}
            <div className="rounded-2xl border border-outline-variant/30 bg-surface-container/80 p-6 transition-all duration-300 hover:border-primary/40 hover:bg-surface-container-high">
              <h3 className="mb-5 text-xl font-semibold text-on-surface">
                Student Features
              </h3>

              <ul className="space-y-3">
                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Daily mood logging with emotional history
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  AI-generated emotional insights & recommendations
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Study activity and productivity tracking
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Real-time messaging with assigned mentor
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Task management and deadline tracking
                </li>
              </ul>
            </div>

            {/* Mentor Features */}
            <div className="rounded-2xl border border-outline-variant/30 bg-surface-container/80 p-6 transition-all duration-300 hover:border-primary/40 hover:bg-surface-container-high">
              <h3 className="mb-5 text-xl font-semibold text-on-surface">
                Mentor Features
              </h3>

              <ul className="space-y-3">
                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Manage multiple student relationships
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Assign and track student tasks
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Monitor student emotional trends
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Real-time 1-on-1 messaging
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Progress evaluation & feedback loops
                </li>
              </ul>
            </div>

            {/* Institution Features */}
            <div className="rounded-2xl border border-outline-variant/30 bg-surface-container/80 p-6 transition-all duration-300 hover:border-primary/40 hover:bg-surface-container-high md:col-span-2 xl:col-span-1">
              <h3 className="mb-5 text-xl font-semibold text-on-surface">
                Institution Features
              </h3>

              <ul className="space-y-3">
                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Department-wise analytics
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  High-level wellbeing trends
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Risk indicators & alerts
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Approval workflows for new users
                </li>

                <li className="flex gap-3 text-sm leading-6 text-on-surface-variant">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Bulk management of mentors & students
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* System Architecture */}
        <section className="mb-6 rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-4 text-2xl font-semibold text-on-surface">
            System Architecture
          </h2>

          <p className="mb-5 text-on-surface-variant">
            The system follows a cross-platform architecture with React Native
            frontend using Expo, real-time WebSocket communication via
            Socket.io, and a Node.js backend powered by MongoDB and Google
            Gemini AI for intelligent mentoring and mood analysis.
          </p>

          <div className="flex w-full justify-center overflow-hidden rounded-lg border border-outline-variant/40 bg-surface-container-low p-4 shadow-sm">
            <img
              src={mentosys}
              alt="Mentolytics System Architecture Diagram"
              className="h-auto w-full max-w-5xl object-contain"
            />
          </div>
        </section>

        {/* Database Diagram */}
        <section className="mb-6 rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-4 text-2xl font-semibold text-on-surface">
            Database Diagram
          </h2>

          <p className="mb-5 text-on-surface-variant">
            The database architecture includes collections for Users
            (students, mentors, admins), Sessions, Messages, Mood Entries, and
            AI Insights. Real-time synchronization is maintained through
            MongoDB and WebSocket connections for collaborative mentoring
            experiences.
          </p>

          <div className="flex w-full justify-center overflow-hidden rounded-lg border border-outline-variant/40 bg-surface-container-low p-4 shadow-sm">
            <img
              src={mentodb}
              alt="Mentolytics Database Diagram"
              className="h-auto w-full max-w-5xl object-contain"
            />
          </div>
        </section>

        {/* How It Works */}
        <section className="mt-8 mb-6">
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-on-surface md:text-3xl">
              How It Works
            </h2>

            <p className="mt-2 text-sm leading-6 text-on-surface-variant">
              A simple workflow showing how students, mentors, institutions,
              and AI work together within Mentolytics.
            </p>
          </div>

          <div className="rounded-2xl border border-outline-variant/30 bg-surface-container/80 p-5 sm:p-6">
            <ol className="space-y-5">
              {[
                [
                  "Registration",
                  "Users sign up with their role, while institutions approve new student and mentor accounts.",
                ],
                [
                  "Matching",
                  "AI-powered suggestions help match students with suitable mentors based on their needs and profiles.",
                ],
                [
                  "Daily Engagement",
                  "Students log their daily moods and track study activities in real-time.",
                ],
                [
                  "Mentorship",
                  "Mentors assign tasks, provide feedback, and monitor student progress through live charts and activity data.",
                ],
                [
                  "AI Analysis",
                  "The system analyzes emotional trends to identify students who may need additional support and provides relevant recommendations.",
                ],
                [
                  "Institution Insights",
                  "Institutions access dashboards containing department-level wellbeing metrics and overall student insights.",
                ],
              ].map(([title, description], index) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {index + 1}
                  </span>

                  <div>
                    <h3 className="font-semibold text-on-surface">
                      {title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-on-surface-variant">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Results */}
        <section className="mt-8 mb-6 border-y border-outline-variant/30 py-8">
          <p className="font-label-sm text-label-sm text-secondary">
            RESULTS
          </p>

          <h2 className="mt-2 text-2xl font-bold text-on-surface md:text-3xl">
            A clearer support loop for every role.
          </h2>

          <p className="mt-3 max-w-3xl leading-7 text-on-surface-variant">
            Mentolytics brings student activity, mentor feedback, and
            institutional insight into one connected workflow, demonstrating a
            practical full-stack approach to a sensitive, multi-role product
            problem.
          </p>
        </section>

        {/* Future Roadmap */}
        <section className="mt-8 mb-6">
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-on-surface md:text-3xl">
              Future Roadmap
            </h2>

            <p className="mt-2 text-sm leading-6 text-on-surface-variant">
              Planned improvements and future capabilities for expanding the
              Mentolytics platform.
            </p>
          </div>

          <div className="rounded-2xl border border-outline-variant/30 bg-surface-container/80 p-5 sm:p-6">
            <ul className="grid gap-4 sm:grid-cols-2">
              {[
                "Interactive data visualization dashboards for institutions",
                "Professional therapist portal integration for clinical support",
                "Predictive mental health scoring models using ML",
                "Integrated payment gateway for premium institutional features",
                "Voice-enabled AI companion for accessibility",
                "Wearable integration for biometric health tracking",
                "Multi-language support for global reach",
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-6 text-on-surface-variant"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Project Links */}
        <section className="mt-6 rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-5 text-2xl font-semibold text-on-surface">
            Project Links
          </h2>

          <div className="flex flex-wrap gap-4">

            {/* Google Drive */}
            <a
              href="https://drive.google.com/file/d/1jVwj48jMQAWXzGkU5zR241xnayqdbHe4/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md bg-secondary px-4 py-2 text-sm font-medium text-on-secondary transition hover:opacity-90"
            >
              Live Demo
            </a>

            {/* GitHub Repository */}
            <a
              href="https://github.com/dev-amber/Mentolytics"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md border border-outline-variant/50 bg-surface-container-low px-4 py-2 text-sm font-medium text-on-surface-variant transition hover:border-secondary hover:text-on-surface"
            >
              GitHub
            </a>

          </div>
        </section>

      </div>
    </div>
  );
};

export default MentolyticsCaseStudy;