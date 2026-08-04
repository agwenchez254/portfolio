import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Projects } from "./Projects";
import { projects } from "@/lib/data";

describe("Projects section", () => {
  it("renders one card per project in the content data", () => {
    render(<Projects />);

    projects.forEach((project) => {
      expect(screen.getByRole("heading", { name: project.title })).toBeInTheDocument();
    });
  });
});
