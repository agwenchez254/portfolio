import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SideProjects } from "./SideProjects";
import { sideProjects } from "@/lib/data";

describe("SideProjects section", () => {
  it("renders one card per side project in the content data", () => {
    render(<SideProjects />);

    sideProjects.forEach((project) => {
      expect(screen.getByRole("heading", { name: project.title })).toBeInTheDocument();
    });
  });
});
