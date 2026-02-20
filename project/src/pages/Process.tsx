import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';

const sections = [
  { id: 'reach-out', step: '01', title: 'Reach out' },
  { id: 'discovery', step: '02', title: 'Discovery' },
  { id: 'technical-review', step: '03', title: 'Technical Review' },
  { id: 'team-assembly', step: '04', title: 'Team Assembly' },
  { id: 'launch', step: '05', title: 'Launch' },
];

export default function Process() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Defer until after paint so elements exist
      requestAnimationFrame(() => {
        const el = document.getElementById(hash.replace('#', ''));
        if (el) {
          // Offset for sticky header (~96px). Ensures heading is visible.
          const headerOffset = 96;
          const y = el.getBoundingClientRect().top + window.pageYOffset - headerOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [hash]);

  return (
    <section className="section-y">
      <div className="mx-auto max-w-7xl container-px">
        <div className="text-center mb-12">
          <h1 className="heading-lg gradient-text font-display mb-2">Working With Us</h1>
          <p className="lead text-gray-800 dark:text-neutral-03">A simple, predictable path from first hello to launch.</p>
        </div>

        <nav className="mb-10 flex flex-wrap gap-3 justify-center">
          {sections.map((s) => (
            <Link key={s.id} to={`#${s.id}`} className="rounded-full px-4 py-2 text-sm card hover:shadow-glow">
              <span className="font-semibold gradient-text mr-2">{s.step}</span>
              <span className="text-gray-800 dark:text-neutral-02">{s.title}</span>
            </Link>
          ))}
        </nav>

        <div className="space-y-16">
          {/* Reach out */}
          <article id="reach-out" className="card p-8 scroll-mt-24 md:scroll-mt-28">
            <h2 className="text-2xl font-bold gradient-text mb-3">01 · Reach out</h2>
            <p className="text-gray-700 dark:text-neutral-03 mb-4">Tell us briefly about your idea, goals, and timeline. We reply within one business day with next steps and a short scheduling link.</p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
              <li>Share objectives, audience, and constraints</li>
              <li>We confirm fit and suggest a discovery call</li>
              <li>Sign a mutual NDA if needed</li>
            </ul>
          </article>

          {/* Discovery */}
          <article id="discovery" className="card p-8 scroll-mt-24 md:scroll-mt-28">
            <h2 className="text-2xl font-bold gradient-text mb-3">02 · Discovery</h2>
            <p className="text-gray-700 dark:text-neutral-03 mb-4">We clarify scope, success criteria, and unknowns. You get a lightweight plan with options and a ballpark range.</p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
              <li>Requirements walkthrough and constraints</li>
              <li>Risks and assumptions documented</li>
              <li>Delivery options and rough estimates</li>
            </ul>
          </article>

          {/* Technical Review */}
          <article id="technical-review" className="card p-8 scroll-mt-24 md:scroll-mt-28">
            <h2 className="text-2xl font-bold gradient-text mb-3">03 · Technical Review</h2>
            <p className="text-gray-700 dark:text-neutral-03 mb-4">We review architecture choices and integrations to keep things maintainable and cost‑effective.</p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
              <li>Target architecture and tech choices</li>
              <li>Data, auth, and compliance considerations</li>
              <li>Delivery plan and milestones draft</li>
            </ul>
          </article>

          {/* Team Assembly */}
          <article id="team-assembly" className="card p-8 scroll-mt-24 md:scroll-mt-28">
            <h2 className="text-2xl font-bold gradient-text mb-3">04 · Team Assembly</h2>
            <p className="text-gray-700 dark:text-neutral-03 mb-4">We propose a right‑sized team and cadence. You meet the leads and confirm the collaboration model.</p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
              <li>Roles, responsibilities, and availability</li>
              <li>Weekly demo cadence and comms channels</li>
              <li>Start date and onboarding checklist</li>
            </ul>
          </article>

          {/* Launch */}
          <article id="launch" className="card p-8 scroll-mt-24 md:scroll-mt-28">
            <h2 className="text-2xl font-bold gradient-text mb-3">05 · Launch</h2>
            <p className="text-gray-700 dark:text-neutral-03 mb-4">We kick off with a short plan, set up environments, and start delivering in small, reviewable increments.</p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700 dark:text-neutral-03">
              <li>Environment + repo setup</li>
              <li>Backlog, priorities, and first milestone</li>
              <li>Transparent progress reports and demos</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
