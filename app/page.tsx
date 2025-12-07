// app/page.tsx
"use client";

import Link from "next/link";
import { ChatWidget } from "@/components/ChatWidget";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
];

export default function HomePage() {
  return (

    <>
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link href="#top" className="font-semibold tracking-tight">
            <span className="text-slate-100">Tushar</span>
            <span className="text-sky-400">Koley</span>
          </Link>
          <nav className="hidden gap-6 text-sm md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-slate-300 hover:text-sky-400 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-4">
        {/* Hero */}
        <section className="flex flex-col gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-400">
              Personal site · tusharkoley.com
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Senior Python engineer,{" "}
              <span className="text-sky-400">AI & data builder</span>.
            </h1>
            <p className="mt-4 text-sm text-slate-300 sm:text-base">
              I design and ship reliable data platforms, AI-driven workflows,
              and trading tools. I currently contract through{" "}
              <span className="font-medium text-slate-100">
                Koleys Technology Ltd
              </span>{" "}
              while building my own products and experiments on the side.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#experience"
                className="rounded-full bg-sky-500 px-5 py-2 text-sm font-medium text-slate-950 hover:bg-sky-400 transition-colors"
              >
                View experience
              </a>
              <a
                href="#contact"
                className="rounded-full border border-slate-700 px-5 py-2 text-sm font-medium text-slate-100 hover:border-sky-400 hover:text-sky-300 transition-colors"
              >
                Contact me
              </a>
            </div>
          </div>

          <div className="mt-8 w-full max-w-xs md:mt-0">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-5 shadow-xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
                Quick snapshot
              </p>
              <div className="mt-4 space-y-3 text-sm text-slate-200">
                <div className="flex justify-between">
                  <span>Role</span>
                  <span className="text-slate-300">
                    Senior Python / Data Engineer
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Focus</span>
                  <span className="text-slate-300">
                    AI · data platforms · trading tools
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Location</span>
                  <span className="text-slate-300">United Kingdom</span>
                </div>
                <div className="flex justify-between">
                  <span>Stack</span>
                  <span className="text-slate-300">
                    Python · PostgreSQL · Docker · Cloud
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-slate-800 py-12">
          <h2 className="text-xl font-semibold tracking-tight text-slate-50">
            About
          </h2>
          <div className="mt-4 space-y-4 text-sm text-slate-300 sm:text-base">
            <p>
              I’m a UK-based software engineer with 20+ years of experience
              building production systems across finance, healthcare, and
              data-intensive products. I enjoy taking messy, complex
              requirements and turning them into clean, reliable systems that
              are easy to operate and extend.
            </p>
            <p>
              I currently work as a contractor through{" "}
              <span className="font-medium text-slate-100">
                Koleys Technology Ltd
              </span>
              , focusing on Python, data engineering, and AI-driven workflows.
              My recent work includes cloud-native platforms, CI/CD pipelines,
              and ML-powered analytics in regulated environments.
            </p>
            <p>
              Outside of client work, I experiment with algorithmic trading
              ideas, AI-assisted video editing workflows, and educational
              content that makes complex topics more approachable for students
              and self-learners.
            </p>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="border-t border-slate-800 py-12">
          <h2 className="text-xl font-semibold tracking-tight text-slate-50">
            Experience
          </h2>
          <div className="mt-6 space-y-4">
            <ExperienceCard
              title="Founder · Koleys Technology Ltd"
              subtitle="Contracting & consulting · 2023 – present"
              bullets={[
                "Delivering Python-based data and AI solutions for clients, with a focus on healthcare, analytics, and cloud-native systems.",
                "Designing robust architectures, CI/CD workflows, and observability to keep platforms maintainable over the long term.",
              ]}
            />
            <ExperienceCard
              title="Senior Python / Data Engineer (Contract)"
              subtitle="Global pharma / healthcare · UK · 2024 – present"
              bullets={[
                "Working on AI/ML-driven workflows for imaging and oncology data.",
                "Building reliable data pipelines, containerised services, and integrations with modern cloud tooling.",
              ]}
            />
            <ExperienceCard
              title="Previous roles"
              subtitle="Various engineering & leadership positions"
              bullets={[
                "Over two decades of experience across backend engineering, data platforms, and technical leadership in different domains.",
              ]}
            />
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-slate-800 py-12">
          <h2 className="text-xl font-semibold tracking-tight text-slate-50">
            Projects
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <ProjectCard
              name="TradeZens"
              description="A personal trading and analytics project exploring systematic strategies, risk tracking, and visual dashboards built with a modern Python backend and web UI."
              tags={["Python", "Trading", "Analytics", "PostgreSQL"]}
            />
            <ProjectCard
              name="AI Video & Content Automation"
              description="Experimental workflows using agentic AI to turn raw footage into structured short-form content (shorts, reels, YouTube), focusing on automation and repeatability."
              tags={["AI", "Automation", "Video", "Agents"]}
            />
          </div>
        </section>

        {/* Writing */}
        <section id="writing" className="border-t border-slate-800 py-12">
          <h2 className="text-xl font-semibold tracking-tight text-slate-50">
            Writing & ideas
          </h2>
          <p className="mt-4 text-sm text-slate-300 sm:text-base">
            I&apos;m gradually organising notes and ideas on topics like
            algorithmic trading, building durable data platforms, and learning
            paths for students interested in biology, psychology, and
            programming.
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Public posts will appear here once they&apos;re ready.
          </p>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-slate-800 py-12">
          <h2 className="text-xl font-semibold tracking-tight text-slate-50">
            Contact
          </h2>
          <div className="mt-4 space-y-4 text-sm text-slate-300 sm:text-base">
            <p>
              I&apos;m open to contract roles, collaborations on AI tooling and
              automation, and selected mentoring or content projects.
            </p>
            <ul className="space-y-2">
              <li>
                📧{" "}
                <span className="font-medium text-slate-100">
                  tushar@tusharkoley.com
                </span>{" "}
                (once email routing is configured)
              </li>
              <li>
                🔗 LinkedIn:{" "}
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-400 hover:underline"
                >
                  your-linkedin-profile
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Tushar Koley. All rights reserved.</p>
          <div className="flex gap-4">
            <a
              href="https://koleystechnology.com"
              className="hover:text-sky-400 transition-colors"
            >
              Koleys Technology Ltd
            </a>
            <a
              href="https://tradezens.com"
              className="hover:text-sky-400 transition-colors"
            >
              TradeZens
            </a>
          </div>
        </div>
      </footer>
    </div>
    <ChatWidget />
    </>
  );
}

type ExperienceCardProps = {
  title: string;
  subtitle: string;
  bullets: string[];
};

function ExperienceCard({ title, subtitle, bullets }: ExperienceCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
      <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
      <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
      <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-slate-300 sm:text-sm">
        {bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

type ProjectCardProps = {
  name: string;
  description: string;
  tags?: string[];
};

function ProjectCard({ name, description, tags = [] }: ProjectCardProps) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
      <h3 className="text-sm font-semibold text-slate-100">{name}</h3>
      <p className="mt-2 text-sm text-slate-300 flex-1">{description}</p>
      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-700 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-400"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
