"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { Project } from "../../types/projects";

type View = "projects" | "ai";

const VIEWS: { id: View; label: string }[] = [
  { id: "projects", label: "projects" },
  { id: "ai", label: "ai projects" },
];

const COPY = {
  projects: {
    eyebrow: "my work",
    title: "projects",
    accent: "portfolio",
    subtitle: "a collection of things i've built - without AI, for the most part",
    body: "here are some of my favorite projects, ranging from web apps to hardware builds and research.",
  },
  ai: {
    eyebrow: "my ai-powered work",
    title: "ai",
    accent: "projects",
    subtitle: "products i've produced entirely with AI",
    body: "testing the limits of my claude subscription to see what's possible. not the most intellectually stimulating, but fun output.",
  },
};

// "M/YYYY" -> a number that sorts chronologically
const dateValue = (date: string) => {
  const [month, year] = date.split("/").map(Number);
  return year * 12 + month;
};

const newestFirst = (items: Project[]) =>
  [...items].sort((a, b) => dateValue(b.date) - dateValue(a.date));

const yearOf = (project: Project) => project.date.split("/")[1];

interface Props {
  projects: Project[];
  aiProjects: Project[];
}

export default function ProjectsSection({ projects, aiProjects }: Props) {
  const [view, setView] = useState<View>("projects");
  const describedAiProjects = aiProjects.filter((project) => project.summary);
  const copy = COPY[view];
  const items = newestFirst(view === "projects" ? projects : describedAiProjects);
  const featured = items.filter((project) => project.featured);
  const others = items.filter((project) => !project.featured);

  return (
    <MotionConfig reducedMotion="user">
      <section id="projects" className="mt-24 scroll-mt-28">
        {describedAiProjects.length > 0 && (
          <div role="group" aria-label="Choose which projects to show" className="glass rounded-full p-1 flex w-fit mb-8">
            {VIEWS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={view === id}
                onClick={() => setView(id)}
                className={`relative rounded-full px-5 py-2 text-sm font-medium cursor-pointer transition-colors ${
                  view === id ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                {view === id && (
                  <motion.span
                    layoutId="project-switch-highlight"
                    className="absolute inset-0 rounded-full border border-[var(--tertiary-color)]/50 bg-[var(--tertiary-color)]/25"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <p className="text-sm uppercase tracking-wide text-[var(--tertiary-color)]/80 mb-2">{copy.eyebrow}</p>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              {copy.title} <span className="text-[var(--tertiary-color)]">{copy.accent}</span>.
              <span className="block text-lg font-normal mt-3 text-[var(--tertiary-color)]">{copy.subtitle}</span>
            </h2>
            <p className="mt-6 max-w-xl text-[var(--tertiary-color)]">{copy.body}</p>

            {featured.length > 0 && (
              <div className="mt-16 space-y-20">
                {featured.map((project) => (
                  <FeaturedProject key={project.id} project={project} />
                ))}
              </div>
            )}

            {others.length > 0 && (
              <div className="mt-24">
                {featured.length > 0 && <h3 className="text-2xl font-bold mb-6">more projects</h3>}
                <div className="border-b border-white/15">
                  {others.map((project) => (
                    <ProjectRow key={project.id} project={project} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  const { id, title, summary, image, video } = project;
  return (
    <motion.article
      id={id}
      className="scroll-mt-28 grid gap-x-10 gap-y-6 border-t border-white/15 pt-8 md:grid-cols-3"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div>
        <h3 className="text-2xl md:text-3xl font-bold leading-tight">{title}</h3>
        <p className="mt-2 text-sm text-white/60">{yearOf(project)}</p>
        <ProjectLinks project={project} />
      </div>

      <div className="md:col-span-2">
        {video ? (
          <video
            className="mb-6 aspect-video w-full rounded-lg border border-white/15 bg-black object-cover"
            src={video}
            poster={image?.src.src}
            aria-label={`${title} demo`}
            controls
            muted
            loop
            playsInline
            preload="none"
          />
        ) : (
          image && (
            <Image
              className="mb-6 w-full rounded-lg border border-white/15"
              src={image.src}
              alt={image.alt}
              sizes="(min-width: 768px) 640px, 100vw"
            />
          )
        )}
        <p className="max-w-prose text-lg leading-relaxed text-white/85">{summary}</p>
        <Tech project={project} />
      </div>
    </motion.article>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const { id, title, tagline, summary, image } = project;
  return (
    // The browser opens the row itself for /#id links, before React loads
    <details suppressHydrationWarning className="group border-t border-white/15">
      <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-baseline gap-x-10 gap-y-1 py-5 transition-colors hover:text-[var(--tertiary-color)] md:grid-cols-3 [&::-webkit-details-marker]:hidden">
        <span className="text-lg font-bold">{title}</span>
        <span className="contents md:col-span-2 md:flex md:items-baseline md:justify-between md:gap-6">
          <span className="row-start-2 text-white/70">{tagline}</span>
          <span className="flex items-baseline gap-4 text-sm text-white/60">
            {yearOf(project)}
            <span aria-hidden="true" className="text-lg leading-none transition-transform group-open:rotate-45">
              +
            </span>
          </span>
        </span>
      </summary>

      {/* The id sits inside so that opening /#id also opens the row */}
      <div id={id} className="scroll-mt-60 grid gap-x-10 pb-8 md:grid-cols-3 md:scroll-mt-48">
        <div className="flex flex-col gap-6 sm:flex-row md:col-span-2 md:col-start-2">
          {image && (
            <Image
              className="w-40 shrink-0 self-start rounded-lg border border-white/15"
              src={image.src}
              alt={image.alt}
              unoptimized
            />
          )}
          <div>
            <p className="max-w-prose leading-relaxed text-white/85">{summary}</p>
            <Tech project={project} />
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </details>
  );
}

function Tech({ project }: { project: Project }) {
  if (!project.tech?.length) return null;
  return <p className="mt-4 text-sm text-white/60">{project.tech.join(", ")}</p>;
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.links?.length) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
      {project.links.map(({ label, href }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title}: ${label}`}
            className="font-medium text-[var(--tertiary-color)] underline decoration-[var(--tertiary-color)]/40 underline-offset-4 transition hover:decoration-current"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
