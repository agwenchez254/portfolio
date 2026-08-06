import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SideProjectCard } from "./SideProjectCard";
import type { SideProject } from "@/lib/data";

const project: SideProject = {
  id: "test-side-project",
  title: "Test Side Project",
  description: "A side project used only for testing.",
  tags: ["Next.js", "TypeScript"],
  highlights: ["Ships a working live demo"],
  liveUrl: "https://example.com/live",
  imageSrc: "/side-projects/example.png",
};

describe("SideProjectCard", () => {
  it("renders title, tags, highlights, and live links", () => {
    render(<SideProjectCard project={project} />);

    expect(screen.getByRole("heading", { name: "Test Side Project" })).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("Ships a working live demo")).toBeInTheDocument();

    const liveLinks = screen.getAllByRole("link", { name: /live/i });
    expect(liveLinks.length).toBeGreaterThanOrEqual(2);
    liveLinks.forEach((link) => {
      expect(link).toHaveAttribute("href", project.liveUrl);
      expect(link).toHaveAttribute("target", "_blank");
    });
  });
});
