"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import AnimatedSection from "./AnimatedSection";
import { type Project, projects } from "@/data/projects";
import { brandIcon } from "./techIcons";

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      delay: i * 0.12,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

const gradients = [
  "from-accent to-accent-hover",
  "from-accent-hover to-accent",
  "from-accent/80 to-accent-hover/80",
  "from-accent-hover/80 to-accent/80",
];

function initials(title: string) {
  return title
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const smoothY = useSpring(mouseY, { stiffness: 300, damping: 30 });
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${smoothX}px ${smoothY}px, rgba(232, 160, 180, 0.18), transparent 70%)`;

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  }

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      whileHover={reduceMotion ? undefined : { y: -10, scale: 1.008 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,box-shadow] duration-500 hover:border-accent/60 hover:shadow-[0_24px_60px_-20px_rgba(214,132,158,0.45)] md:h-[540px]"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-500"
        style={{ background: spotlight, opacity: hovered ? 1 : 0 }}
      />

      <Link
        href={`/projects/${project.slug}`}
        className="relative block shrink-0 p-2"
        aria-label={`${project.title} project details`}
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-background">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              sizes="(min-width: 1072px) 564px, 100vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            />
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${gradients[index % gradients.length]}`}
            >
              <span className="text-4xl font-bold text-white/90">
                {initials(project.title)}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-foreground/10 transition-opacity duration-500 group-hover:opacity-0" />
          <span className="absolute bottom-3 right-3 translate-y-2 rounded-full bg-background/90 px-3 py-1 text-[11px] font-medium text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            View details
          </span>
        </div>
      </Link>

      <div className="relative flex min-h-0 w-full flex-1 flex-col px-5 pb-5 pt-3 md:px-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-border bg-background p-1.5 transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105">
              {project.logo ? (
                <Image
                  src={project.logo}
                  alt={`${project.title} logo`}
                  fill
                  sizes="56px"
                  className="object-contain p-1.5"
                />
              ) : (
                <div
                  className={`flex size-full items-center justify-center rounded-lg bg-gradient-to-br ${gradients[index % gradients.length]}`}
                >
                  <span className="text-base font-bold text-white/90">
                    {initials(project.title)}
                  </span>
                </div>
              )}
            </div>
            <Link href={`/projects/${project.slug}`} className="min-w-0">
              <h3 className="truncate text-lg font-semibold text-foreground transition-colors duration-300 group-hover:text-accent-hover md:text-xl">
                {project.title}
              </h3>
            </Link>
          </div>
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-accent transition-all duration-300 hover:border-accent/60 hover:bg-accent/10 hover:text-accent-hover"
          >
            {project.linkLabel ?? "Live"}
            <svg
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>

        <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-hover">
          <span className="size-1.5 rounded-full bg-accent" />
          {project.roleSummary}
        </span>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-4 flex shrink-0 items-center justify-between border-t border-border pt-3">
          <div className="flex items-center gap-3">
            {project.tags.slice(0, 6).map((tag) => (
              <span
                key={tag}
                title={tag}
                className="transition-transform duration-300 hover:-translate-y-1 hover:scale-125"
              >
                {brandIcon(tag, 22)}
              </span>
            ))}
          </div>
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`Read more about ${project.title}`}
            className="flex size-8 items-center justify-center rounded-full border border-border bg-background text-muted transition-all duration-300 hover:border-accent/60 hover:bg-accent/10 hover:text-accent-hover"
          >
            <svg
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <AnimatedSection>
      <section id="projects" className="px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <motion.p
            className="mb-2 font-mono text-xs text-accent sm:text-sm"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
          >
            &lt;Projects /&gt;
          </motion.p>
          <motion.p
            className="mb-12 text-lg text-muted"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            Some things I&apos;ve built.
          </motion.p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,500px),1fr))] gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}
