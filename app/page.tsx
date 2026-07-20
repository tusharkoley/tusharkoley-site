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
                  className="text-slate-300 transition-colors hover:text-sky-400"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <main id="top" className="mx-auto max-w-5xl px-4">
          <section className="flex flex-col gap-6 py-16 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-400">
                AI solution architect · tusharkoley.com
              </p>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Principal AI Architect, MLOps lead, and enterprise delivery partner.
              </h1>
              <p className="mt-4 text-sm text-slate-300 sm:text-base">
                I design and govern AI strategy, cloud-native ML platforms, and secure data systems for healthcare, finance, and enterprise teams. My focus is turning ambitious technical ideas into production systems that are compliant, observable, and built to last.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#experience"
                  className="rounded-full bg-sky-500 px-5 py-2 text-sm font-medium text-slate-950 transition-colors hover:bg-sky-400"
                >
                  View experience
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-slate-700 px-5 py-2 text-sm font-medium text-slate-100 transition-colors hover:border-sky-400 hover:text-sky-300"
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
                  <div className="flex justify-between gap-4">
                    <span>Role</span>
                    <span className="text-right text-slate-300">Principal AI Architect</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Focus</span>
                    <span className="text-right text-slate-300">AI strategy · MLOps · cloud architecture</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Location</span>
                    <span className="text-right text-slate-300">Luton, UK</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Stack</span>
                    <span className="text-right text-slate-300">Python · Kubernetes · Kubeflow · GCP · AWS</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="about" className="border-t border-slate-800 py-12">
            <h2 className="text-xl font-semibold tracking-tight text-slate-50">About</h2>
            <div className="mt-4 space-y-4 text-sm text-slate-300 sm:text-base">
              <p>
                I am a principal-level architect with 20+ years of enterprise experience spanning AI strategy, MLOps, cloud-native platforms, and secure data systems. I work best where technical depth, delivery discipline, and stakeholder alignment all matter.
              </p>
              <p>
                My current work centers on oncology medical imaging, where I am helping teams move from local experimentation to governed, containerized ML workflows with reproducibility, versioning, and compliance built in from the start.
              </p>
              <p>
                I also enjoy building independent tools and automation, with a strong bias toward useful systems that reduce manual effort and make complex work easier to reason about.
              </p>
            </div>
          </section>

          <section id="experience" className="border-t border-slate-800 py-12">
            <h2 className="text-xl font-semibold tracking-tight text-slate-50">Experience</h2>
            <div className="mt-6 space-y-4">
              <ExperienceCard
                title="AstraZeneca"
                subtitle="Principal AI Architect / MLOps Lead · Cambridge · 05/2025 – current"
                bullets={[
                  "Directing enterprise AI integration strategy for oncology medical imaging workflows.",
                  "Architecting production ML pipelines on Kubernetes, Kubeflow, GitLab CI/CD, and GCP.",
                  "Enforcing model versioning, artifact tracking, and compliance standards for regulated healthcare delivery.",
                ]}
              />
              <ExperienceCard
                title="Deutsche Bank Group and TCS"
                subtitle="Principal ML Architect / Cyber Security Lead · London · 10/2023 – 05/2025"
                bullets={[
                  "Designed enterprise network segmentation and security automation for high-risk banking infrastructure.",
                  "Built Python-driven assessment and compliance workflows to strengthen security posture and auditability.",
                  "Applied zero-trust and access-control patterns across distributed systems.",
                ]}
              />
              <ExperienceCard
                title="Apple and TCS"
                subtitle="Enterprise Cloud Architect / Lead Python Engineer · London · 01/2022 – 09/2023"
                bullets={[
                  "Led cloud architecture for AWS-based financial operations and data processing platforms.",
                  "Helped deliver CashAPS, an automated fintech reconciliation engine powered by OCR and parsing workflows.",
                  "Supported ML and data science initiatives with scalable APIs and resilient pipelines.",
                ]}
              />
              <ExperienceCard
                title="Earlier architecture roles"
                subtitle="Costa Coffee, PwC, Nike, GM, and Wipro"
                bullets={[
                  "Built enterprise integration, API, and data systems across retail, manufacturing, and GTM platforms.",
                  "Delivered backend systems, observability, CI/CD improvements, and architectural governance across large teams.",
                ]}
              />
            </div>
          </section>

          <section id="projects" className="border-t border-slate-800 py-12">
            <h2 className="text-xl font-semibold tracking-tight text-slate-50">Projects</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <ProjectCard
                name="EditMyMovie"
                description="An AI-powered video editing application built with Agentic AI, Django, Python, and FFmpeg to automate media processing and workflow orchestration."
                tags={["Agentic AI", "Python", "Django", "FFmpeg"]}
              />
              <ProjectCard
                name="AI architecture notes"
                description="A growing set of notes and patterns around durable AI delivery, cloud platform design, compliance, and practical MLOps for regulated environments."
                tags={["AI", "MLOps", "Cloud", "Governance"]}
              />
            </div>
          </section>

          <section id="writing" className="border-t border-slate-800 py-12">
            <h2 className="text-xl font-semibold tracking-tight text-slate-50">Writing & ideas</h2>
            <p className="mt-4 text-sm text-slate-300 sm:text-base">
              I am organising notes on enterprise AI governance, MLOps design, regulated delivery, cybersecurity, and practical automation ideas that can save teams time without lowering quality.
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Public posts and longer-form case studies will appear here as they are ready.
            </p>
          </section>

          <section id="contact" className="border-t border-slate-800 py-12">
            <h2 className="text-xl font-semibold tracking-tight text-slate-50">Contact</h2>
            <div className="mt-4 space-y-4 text-sm text-slate-300 sm:text-base">
              <p>
                I am open to architecture consulting, AI platform strategy, MLOps delivery, and selected mentoring or content projects.
              </p>
              <ul className="space-y-2">
                <li>
                  Email: <span className="font-medium text-slate-100">tusharkoley@gmail.com</span>
                </li>
                <li>
                  Website:{" "}
                  <a
                    href="https://tusharkoley.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-400 hover:underline"
                  >
                    tusharkoley.com
                  </a>
                </li>
                <li>
                  YouTube:{" "}
                  <a
                    href="https://www.youtube.com/channel/UCumauSqD-QJhi2T7Br3lHxg"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-400 hover:underline"
                  >
                    Channel link
                  </a>
                </li>
              </ul>
            </div>
          </section>
        </main>

        <footer className="border-t border-slate-800 py-6">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} Tushar Koley. All rights reserved.</p>
            <div className="flex gap-4">
              <a
                href="https://tusharkoley.com"
                className="transition-colors hover:text-sky-400"
              >
                tusharkoley.com
              </a>
              <a
                href="https://www.youtube.com/channel/UCumauSqD-QJhi2T7Br3lHxg"
                className="transition-colors hover:text-sky-400"
              >
                YouTube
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
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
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
      <p className="mt-2 flex-1 text-sm text-slate-300">{description}</p>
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
