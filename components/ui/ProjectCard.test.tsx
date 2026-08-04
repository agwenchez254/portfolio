import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "@/lib/data";

const project: Project = {
  id: "test-project",
  title: "Test Project",
  description: "A project used only for testing.",
  tags: ["Next.js", "TypeScript"],
  metrics: ["100% test coverage on this fixture"],
  liveUrl: "https://example.com/live",
  githubUrl: "https://example.com/code",
};

describe("ProjectCard", () => {
  it("renders title, tags, metrics, and links", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByRole("heading", { name: "Test Project" })).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("100% test coverage on this fixture")).toBeInTheDocument();

    const liveLink = screen.getByRole("link", { name: /Live Demo/i });
    expect(liveLink).toHaveAttribute("href", project.liveUrl);
    expect(liveLink).toHaveAttribute("target", "_blank");

    const codeLink = screen.getByRole("link", { name: /Code/i });
    expect(codeLink).toHaveAttribute("href", project.githubUrl);
  });
});
