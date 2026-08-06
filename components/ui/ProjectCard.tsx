"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import type { Project } from "@/lib/data";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex h-full flex-col rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur transition-colors hover:border-accent/40"
    >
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
        {project.metrics.map((metric) => (
          <li key={metric} className="flex gap-2">
            <span aria-hidden="true" className="text-accent">
              ▹
            </span>
            {metric}
          </li>
        ))}
      </ul>

      {(project.liveUrl || project.githubUrl) && (
        <div className="mt-6 flex gap-4 pt-2 text-sm font-medium">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-accent hover:underline"
            >
              Live Demo <ExternalLink size={14} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground-muted hover:text-accent"
            >
              Code <GithubIcon size={14} />
            </a>
          )}
        </div>
      )}
    </motion.article>
  );
}
