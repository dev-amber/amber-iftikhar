import React from "react";
import Footer from "../../Footer";
import Navbar from "../../Navbar";
import mentodb from "../../../Assets/mentodb.png";
import mentosys from "../../../Assets/mentosys.png";

const MentolyticsCaseStudy = () => {
  return (
    <div className="min-h-screen bg-background text-on-surface dark:text-slate-100">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 py-8 pt-32 md:px-8 lg:px-12">
        <a
          href="/#projects"
          className="mb-8 inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-on-surface-variant transition hover:border-primary/40 hover:text-on-surface"
        >
          ← Go Back
        </a>

        <header className="mb-10 rounded-2xl border border-white/10 bg-surface-container/80 p-6 md:p-8">
         
          <h1 className="text-3xl font-bold text-on-surface md:text-5xl">Mentolytics</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-on-surface-variant md:text-lg">
          <strong>Mentolytics</strong> is an innovative cross-platform mobile application that bridges emotional intelligence 
          with academic growth. It's an AI-powered ecosystem designed for students, mentors, and educational institutions 
          to collaboratively support mental wellbeing and academic performance. By combining real-time mentorship, mood tracking, 
          and intelligent AI insights, Mentolytics creates a holistic environment where emotional health and academic success 
          go hand-in-hand.
        </p>

        </header>

        <section className="mb-10 rounded-2xl border border-white/10 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-4 text-2xl font-semibold text-on-surface">Demo Walkthrough</h2>
          <div className="overflow-hidden rounded-xl border border-white/10">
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

        <section className="mb-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">Frontend (Mobile & Web)</h3>
            <ul className="space-y-3 text-on-surface-variant">
              <li>• Expo (React Native + Web)</li>
              <li>• Expo Router (File-based routing)</li>
              <li>• NativeWind (Tailwind CSS)</li>
              <li>• Reanimated & Gesture Handler</li>
              <li>• Socket.io-client (Real-time)</li>
              <li>• React Context (State Management)</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">Backend</h3>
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

        <section className="mb-10 rounded-2xl border border-white/10 bg-surface-container/80 p-6">
          <h3 className="mb-4 text-xl font-semibold text-on-surface">Project Impact</h3>
          <ul className="space-y-3 text-on-surface-variant">
            <li>Real-time mentorship connections between students and mentors</li>
            <li>AI-powered mood tracking and emotional intelligence analysis</li>
            <li>Personalized academic recommendations based on emotional insights</li>
            <li>Institutional dashboards for educators and administrators</li>
            <li>Cross-platform accessibility with seamless synchronization</li>
          </ul>
        </section>

        <section className="mb-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">Key Features</h3>
            <ul className="space-y-3 text-on-surface-variant">
              <li>• Real-time chat between students and mentors</li>
              <li>• AI-powered mood tracking and emotional insights</li>
              <li>• Personalized academic recommendations</li>
              <li>• Multi-role dashboards (Student, Mentor, Admin)</li>
              <li>• Cross-platform support (Mobile and Web)</li>
              <li>• Automated email notifications and reminders</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">Challenges & Solutions</h3>
            <ul className="space-y-3 text-on-surface-variant">
              <li>• Real-time sync across platforms using Socket.io and React Context</li>
              <li>• Emotion analysis accuracy with Google Gemini AI fine-tuning</li>
              <li>• Cross-platform code sharing with Expo and monorepo structure</li>
              <li>• Scalable database design with MongoDB indexing</li>
              <li>• Privacy and security for sensitive emotional data with encryption</li>
            </ul>
          </div>
        </section>

        <section className="mb-10 rounded-2xl border border-white/10 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-4 text-2xl font-semibold text-on-surface">System Architecture</h2>
          <p className="mb-6 text-on-surface-variant">
            The system follows a cross-platform architecture with React Native frontend using Expo, real-time WebSocket communication via Socket.io, and a Node.js backend powered by MongoDB and Google Gemini AI for intelligent mentoring and mood analysis.
          </p>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-black/30 flex items-center justify-center p-4">
            <img
              src={mentosys}
              alt="System Architecture Diagram"
              className="max-w-full h-auto"
            />
          </div>
        </section>

        <section className="mb-10 rounded-2xl border border-white/10 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-4 text-2xl font-semibold text-on-surface">Database Diagram</h2>
          <p className="mb-6 text-on-surface-variant">
            The database architecture includes collections for Users (students, mentors, admins), Sessions, Messages, Mood Entries, and AI Insights. Real-time synchronization is maintained through MongoDB and WebSocket connections for collaborative mentoring experiences.
          </p>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-black/30 flex items-center justify-center p-4">
            <img
              src={mentodb}
              alt="Database Diagram"
              className="max-w-full h-auto"
            />
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-5 text-2xl font-semibold text-on-surface">Project Links</h2>
          <div className="flex flex-wrap gap-4">
            <a
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-on-primary transition hover:opacity-90"
            >
              Live Site
            </a>
            <a
              href="https://github.com/dev-amber/Mentolytics"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-on-surface-variant transition hover:border-primary/40 hover:text-on-surface\"
            >
              GitHub Repository
            </a>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default MentolyticsCaseStudy;