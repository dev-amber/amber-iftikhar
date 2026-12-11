import React from "react";
import { Link } from "react-router-dom";
import { PRESCRIPTO_URL } from "../../../contants/links";
import prescriptodb from "../../../Assets/prescriptodb.png";
import prescriptosys from "../../../Assets/prescriptosys.png";

const PrescriptoCaseStudy = () => {
  return (
    <div className="min-h-screen bg-background text-on-surface">
   <div className="mx-auto max-w-6xl px-4 py-8 pt-8 md:px-8 lg:px-12">
  <Link
    to="/#projects"
    className="mb-8 inline-flex items-center rounded-md border border-outline-variant/50 bg-surface-container-low px-4 py-2 text-sm text-on-surface-variant transition hover:border-secondary hover:text-on-surface"
  >
    ← Back to projects
  </Link>
        <header className="mb-10 rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6 md:p-8">
         
          <h1 className="text-3xl font-bold text-on-surface md:text-5xl">Prescripto</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-on-surface-variant md:text-lg">
            <strong className="text-on-surface">Prescripto</strong> Doctor Appointment System is a
          web-based platform that enables patients to book appointments with
          doctors online. It provides appointment scheduling, doctor
          availability management, and an intuitive interface to improve
          accessibility and streamline the booking process.
          </p>
        </header>

        <section className="mb-10 rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-4 text-2xl font-semibold text-on-surface">Demo Walkthrough</h2>
          <div className="overflow-hidden rounded-lg border border-outline-variant/40">
            <iframe
              width="100%"
              height="420"
              src="https://www.youtube.com/embed/LsYl1ye-DjI"
              title="Prescripto Demo"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full"
            />
          </div>
        </section>

         <section className="mb-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">Frontend</h3>
            <ul className="space-y-3 text-on-surface-variant">
              <li>• React</li>
              <li>• Tailwind CSS</li>
              <li>• JWT (Authentication)</li>
              <li>• Stripe (Payments)</li>
            </ul>
          </div>

          <div className="rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">Backend</h3>
            <ul className="space-y-3 text-on-surface-variant">
              <li>• Node.js + Express (ESM)</li>
              <li>• MongoDB & Mongoose (Database)</li>
              <li>• Cloudinary (Media Management)</li>
              <li>• Stripe (Payment Gateway)</li>
              <li>• Nodemailer (Email Service)</li>
              <li>• JWT (Security)</li>
            </ul>
          </div>
        </section>

        <section className="mb-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">Key Features</h3>
            <ul className="space-y-3 text-on-surface-variant">
              <li>• Patient registration and profile management</li>
              <li>• Doctor availability calendar and real-time booking</li>
              <li>• Appointment scheduling with automatic confirmation emails</li>
              <li>• Doctor profile and specialization filtering</li>
              <li>• Secure payment integration with Stripe</li>
              <li>• Admin dashboard for appointment management</li>
            </ul>
          </div>

          <div className="rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">Challenges & Solutions</h3>
            <ul className="space-y-3 text-on-surface-variant">
              <li>• Real-time availability sync between patients and doctors using WebSockets</li>
              <li>• Preventing double bookings with database transactions and locking</li>
              <li>• Secure payment handling with PCI compliance via Stripe integration</li>
              <li>• Email notifications for appointment confirmation and reminders</li>
              <li>• Role-based access control for patients, doctors, and admins</li>
            </ul>
          </div>
        </section>

        <section className="mb-10 rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-4 text-2xl font-semibold text-on-surface">System Architecture</h2>
          <p className="mb-6 text-on-surface-variant">
            The system follows a client-server architecture with a React frontend communicating with a Node.js/Express backend via RESTful APIs. JWT authentication secures user sessions, while Stripe handles secure payment processing. Cloudinary manages doctor profile images, and Nodemailer sends automated appointment confirmations and reminders.
          </p>
          <div className="overflow-hidden rounded-lg border border-outline-variant/40 bg-surface-container-low flex items-center justify-center p-4">
            <img
              src={prescriptosys}
              alt="System Architecture Diagram"
              className="max-w-full h-auto"
            />
          </div>
        </section>

        <section className="mb-10 rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-4 text-2xl font-semibold text-on-surface">Database Diagram</h2>
          <p className="mb-6 text-on-surface-variant">
            The database schema includes collections for Users (patients and doctors), Appointments, Doctor Availability Slots, Payments, and Notifications. Relationships maintain referential integrity for appointment bookings and payment records across the system.
          </p>
          <div className="overflow-hidden rounded-lg border border-outline-variant/40 bg-surface-container-low flex items-center justify-center p-4">
            <img
              src={prescriptodb}
              alt="Database Diagram"
              className="max-w-full h-auto"
            />
          </div>
        </section>

        <section className="rounded-xl border border-outline-variant/40 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-5 text-2xl font-semibold text-on-surface">Project Links</h2>
          <div className="flex flex-wrap gap-4">
            <a
              href={PRESCRIPTO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md bg-secondary px-4 py-2 text-sm font-medium text-on-secondary transition hover:opacity-90"
            >
              Live Site
            </a>
            <a
              href="https://github.com/dev-amber/prescripto"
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

export default PrescriptoCaseStudy;