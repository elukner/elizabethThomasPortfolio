import React from 'react';

const skills = {
  'Core Certifications': ['CompTIA Project+'],
  'Programming Languages': ['TypeScript', 'JavaScript', 'Python', 'C#', 'Java', 'C++', 'C', 'PHP', 'SQL'],
  'Frameworks & Libraries': ['React', 'FastAPI', 'Tailwind CSS', 'Selenium WebDriver'],
  'Tools & Infrastructure': ['Git / GitHub', 'Jenkins CI/CD', 'Azure DevOps', 'Supabase / PostgreSQL', 'Render / AWS'],
  'Databases': ['PostgreSQL', 'MySQL', 'MS SQL Server'],
};

const projects = [
  {
    title: 'JobSync AI Web Application',
    tagline: 'Full-Stack Resume Analysis & AI Integration',
    description:
      'Engineered a scalable frontend with React, TypeScript, and Tailwind CSS featuring secure client-side routing. Architected a REST API using Python and FastAPI, integrating the OpenAI API to automate extraction and analysis of professional qualifications from uploaded resumes. Deployed on Render with a Supabase PostgreSQL backend.',
    tech: ['React', 'TypeScript', 'FastAPI', 'OpenAI API', 'Supabase', 'Render'],
    href: 'https://jobsyncai.dev/',
    liveUrl: 'https://jobsyncai.dev/',
  },
  {
    title: 'California Housing Predictive Model',
    tagline: 'Machine Learning & Data Visualization Capstone',
    description:
      'Developed a machine learning application in Python using Scikit-learn and Pandas to predict housing prices with Linear Regression models. Built an interactive GUI and visualization dashboard in Jupyter Notebooks for real-time price estimation based on user-inputted property metrics.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Jupyter', 'Linear Regression'],
    href: 'https://github.com/elukner/PredictiveModelingForHousing',
  },
  {
    title: 'Tank Wars Game',
    tagline: 'Networked Systems & Architectural Design',
    description:
      'Designed and implemented a complete MVC software framework in C# within a pair-programming environment. Built real-time network communication using custom TCP sockets and JSON serialization to synchronize game states between client and server architectures.',
    tech: ['C#', 'TCP Sockets', 'JSON', 'MVC Pattern', '.NET'],
    href: 'https://github.com/elukner/TankWars',
  },
];

const navLinks = [
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#09090f] text-gray-300 font-sans">

      {/* ── NAV ── */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-[#09090f]/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="text-sm font-mono text-violet-400 tracking-widest uppercase">ET</span>
          <ul className="hidden sm:flex items-center gap-6">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="mailto:elukner@gmail.com"
            className="text-sm px-4 py-1.5 rounded-full border border-violet-500/50 text-violet-400 hover:bg-violet-500/10 transition-colors duration-200"
          >
            Hire Me
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <header className="relative pt-40 pb-32 px-6 overflow-hidden text-center">
        {/* ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(139,92,246,0.18) 0%, transparent 70%)',
          }}
        />

        <p className="text-xs font-mono tracking-[0.3em] uppercase text-violet-400 mb-4">
          Full Stack &amp; QA Software Engineer
        </p>
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-white mb-6 leading-none">
          Elizabeth{' '}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: 'linear-gradient(135deg, #a78bfa 0%, #818cf8 50%, #38bdf8 100%)',
            }}
          >
            Thomas
          </span>
        </h1>
        <p className="max-w-xl mx-auto text-base sm:text-lg text-gray-400 leading-relaxed mb-10">
          I bridge robust full-stack engineering and rigorous automated testing — delivering secure,
          production-ready, AI-driven applications with flawless user experiences.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-full bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors duration-200 shadow-lg shadow-violet-500/20"
          >
            View My Work
          </a>
          <a
            href="mailto:elukner@gmail.com"
            className="px-6 py-3 rounded-full border border-white/10 hover:border-white/25 text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200"
          >
            Get In Touch
          </a>
        </div>
      </header>

      {/* ── DIVIDER ── */}
      <div className="max-w-5xl mx-auto px-6">
        <hr className="border-white/5" />
      </div>

      {/* ── SKILLS ── */}
      <section id="skills" className="max-w-5xl mx-auto px-6 py-24">
        <SectionLabel>Technical Skills &amp; Certifications</SectionLabel>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mt-10">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="rounded-2xl border border-white/5 bg-white/[0.03] p-5 hover:border-violet-500/30 transition-colors duration-300"
            >
              <h3 className="text-xs font-mono tracking-widest uppercase text-violet-400 mb-4">
                {category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-300 border border-white/5"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-24">
        <SectionLabel>Featured Engineering Projects</SectionLabel>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" className="max-w-5xl mx-auto px-6 py-24">
        <SectionLabel>Professional Experience</SectionLabel>
        <div className="mt-10 relative border-l border-white/10 pl-8 ml-2 space-y-0">
          {/* timeline dot */}
          <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-violet-500 ring-4 ring-[#09090f]" />

          <div className="pb-2">
            <p className="text-xs font-mono text-violet-400 tracking-widest uppercase mb-1">
              Internship
            </p>
            <h3 className="text-lg font-semibold text-white">Medsphere Systems Corporation</h3>
            <p className="text-sm text-gray-500 mb-4">QA Software Engineer Intern · Sandy, UT</p>
            <ul className="space-y-3">
              {[
                'Built and maintained enterprise end-to-end automated test suites using C# and Selenium, drastically reducing manual cycle times for web-based EHR applications.',
                'Integrated automated scripts directly into Jenkins CI/CD pipelines to guarantee immediate regression testing coverage on new application builds.',
                'Managed defect tracking within Azure DevOps, collaborating with developers during daily Agile sprints to isolate bugs before production deployments.',
              ].map((point) => (
                <li key={point} className="flex gap-3 text-sm text-gray-400 leading-relaxed">
                  <span className="mt-1.5 shrink-0 h-1.5 w-1.5 rounded-full bg-violet-500/70" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── FOOTER / CONTACT ── */}
      <footer id="contact" className="border-t border-white/5 mt-12">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-violet-400 mb-3">
            Let's Connect
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8">Open to Opportunities</h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <FooterLink href="https://github.com/elukner" label="GitHub" external />
            <FooterLink href="https://linkedin.com/in/ethomas-dev/" label="LinkedIn" external />
            <FooterLink href="mailto:elukner@gmail.com" label="elukner@gmail.com" />
          </div>
          <p className="mt-12 text-xs text-gray-600">
            Built with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}

/* ── Sub-components ── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-mono tracking-[0.3em] uppercase text-violet-400 mb-2">
        {children}
      </p>
      <div className="h-px w-12 bg-violet-500/50" />
    </div>
  );
}

interface ProjectCardProps {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  href: string;
  liveUrl?: string;
}

function ProjectCard({ title, tagline, description, tech, href, liveUrl }: ProjectCardProps) {
  return (
    <div className="group relative flex flex-col rounded-2xl border border-white/5 bg-white/[0.03] p-6 hover:border-violet-500/40 hover:bg-white/[0.05] transition-all duration-300 overflow-hidden">
      {/* hover glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,92,246,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="flex-1">
        <p className="text-[10px] font-mono tracking-widest uppercase text-violet-400 mb-2">
          {tagline}
        </p>
        <h3 className="text-base font-semibold text-white mb-3 leading-snug">{title}</h3>
        <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {tech.map((t) => (
          <span
            key={t}
            className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-violet-500/10 text-violet-300 border border-violet-500/20"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-4">
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/30 hover:bg-violet-500/25 transition-colors duration-200"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live Demo
          </a>
        )}
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-400 hover:text-violet-300 transition-colors duration-200"
        >
          {liveUrl ? 'Repository' : 'View Repository'}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17L17 7M7 7h10v10" />
          </svg>
        </a>
      </div>
    </div>
  );
}

function FooterLink({
  href,
  label,
  external,
}: {
  href: string;
  label: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="px-5 py-2.5 rounded-full border border-white/10 text-sm text-gray-300 hover:text-white hover:border-white/25 transition-colors duration-200"
    >
      {label}
    </a>
  );
}
