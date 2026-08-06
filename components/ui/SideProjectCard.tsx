"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { SideProject } from "@/lib/data";

type SideProjectCardProps = {
  project: SideProject;
};

export function SideProjectCard({ project }: SideProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 backdrop-blur transition-colors hover:border-accent/40"
    >
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open live preview of ${project.title}`}
        className="group relative block aspect-[16/10] overflow-hidden border-b border-border"
      >
        <Image
          src={project.imageSrc}
          alt={`${project.title} live preview`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-background">
            Preview Live Site <ExternalLink aria-hidden="true" size={14} />
          </span>
        </div>
      </a>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
        <p className="mt-2 text-sm text-foreground-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Technologies used in ${project.title}`}>
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
              {tag}
            </li>
          ))}
        </ul>

        <ul className="mt-4 space-y-1 text-sm text-foreground-muted">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2">
              <span aria-hidden="true" className="text-accent">
                ▹
              </span>
              {highlight}
            </li>
          ))}
        </ul>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:scale-105"
        >
          View Live Site
          <ExternalLink aria-hidden="true" size={14} />
        </a>
      </div>
    </motion.article>
  );
}
