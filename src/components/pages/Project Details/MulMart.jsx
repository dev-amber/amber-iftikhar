import React from "react";
import { PORTFOLIO_URL } from "../../../contants/links";
import Footer from "../../Footer";
import Navbar from "../../Navbar";
import martsys from "../../../Assets/martsys.png";
import martdb from "../../../Assets/martdb.png";

const MartCaseStudy = () => {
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
         
          <h1 className="text-3xl font-bold text-on-surface md:text-5xl">MulMart</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-on-surface-variant md:text-lg">
            <strong className="text-on-surface">MulMart</strong> is a full-featured online marketplace where multiple vendors can list products, and customers can browse, filter, and purchase items. Built with React, the platform includes authentication, product discovery, vendor dashboards, cart and wishlist flows, and a responsive user experience that works well across devices.
          </p>
        </header>

        <section className="mb-10 rounded-2xl border border-white/10 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-4 text-2xl font-semibold text-on-surface">Demo Walkthrough</h2>
          <div className="overflow-hidden rounded-xl border border-white/10">
            <iframe
              width="100%"
              height="420"
              src="https://www.youtube.com/embed/aDSVMmS4wI0"
              title="MulMart Demo"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full"
            />
          </div>
        </section>

        <section className="mb-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">Tech Stack</h3>
            <ul className="space-y-3 text-on-surface-variant">
              <li><strong className="text-on-surface">Frontend:</strong> React, Tailwind CSS</li>
              <li><strong className="text-on-surface">State & API:</strong> Redux, Axios</li>
              <li><strong className="text-on-surface">Routing:</strong> React Router</li>
              <li><strong className="text-on-surface">Storage:</strong> LocalStorage for cart and auth tokens</li>
              <li><strong className="text-on-surface">Deployment:</strong> Vercel</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">Project Impact</h3>
            <ul className="space-y-3 text-on-surface-variant">
              <li>Multi-vendor onboarding and dashboard flows</li>
              <li>Search, filtering, and product discovery</li>
              <li>Cart, wishlist, and seamless checkout experience</li>
              <li>Persistent shopping sessions and responsive layouts</li>
              <li>Optimized performance with lightweight front-end architecture</li>
            </ul>
          </div>
        </section>

        <section className="mb-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">Key Features</h3>
            <ul className="space-y-3 text-on-surface-variant">
              <li>• Multi-vendor registration and vendor dashboard</li>
              <li>• Product search, filters, and category browsing</li>
              <li>• Shopping cart and wishlist functionality</li>
              <li>• Customer and vendor authentication flows</li>
              <li>• Responsive interface for desktop and mobile</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-surface-container/80 p-6">
            <h3 className="mb-4 text-xl font-semibold text-on-surface">Challenges & Solutions</h3>
            <ul className="space-y-3 text-on-surface-variant">
              <li>• Managing large state with Redux Toolkit and normalized slices</li>
              <li>• Dynamic routing for product and vendor-specific views</li>
              <li>• Persisting user sessions and shopping cart using LocalStorage</li>
              <li>• Improving load performance through route structure and optimization</li>
            </ul>
          </div>
        </section>

        <section className="mb-10 rounded-2xl border border-white/10 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-5 text-2xl font-semibold text-on-surface">System Architecture</h2>
            <p className="mt-4 text-on-surface-variant">
            The system follows a client-server architecture with a React frontend communicating with a RESTful backend API. Redux manages the application state, while authentication and session management are handled via secure tokens stored in localStorage.
          </p>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-black/30">
            <div className="flex min-h-80 items-center justify-center p-8">
  <img
    src={martsys}
    alt="System Architecture Diagram"
    className="max-w-full h-auto"
  />
</div>
          </div>
        
        </section>

        <section className="mb-10 rounded-2xl border border-white/10 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-5 text-2xl font-semibold text-on-surface">Database Diagram</h2>
          <p className="mt-4 text-on-surface-variant">
             The database includes entities for Users (customers and vendors), Products, Orders, Wishlists, and Reviews. Relationships are established through foreign keys to maintain data integrity across the marketplace.
          </p>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-black/30">
            <div className="flex min-h-80 items-center justify-center p-8">
              <p className="text-center text-slate-400">
                 <img
    src={martdb}
    alt="Database Diagram"
    className="max-w-full h-auto"
  />
              </p>
            </div>
          </div>
        
         
        </section>

        <section className="rounded-2xl border border-white/10 bg-surface-container/80 p-6 md:p-8">
          <h2 className="mb-5 text-2xl font-semibold text-on-surface">Project Links</h2>
          <div className="flex flex-wrap gap-4">
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-on-primary transition hover:opacity-90"
            >
              Live Site
            </a>
            <a
              href="https://github.com/dev-amber/Multivendor-e-Shop"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-on-surface-variant transition hover:border-primary/40 hover:text-on-surface"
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

export default MartCaseStudy;