import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Experience } from "./Experience";
import { experience } from "@/lib/data";

describe("Experience section", () => {
  it("renders every role, company, and achievement", () => {
    render(<Experience />);

    experience.forEach((entry) => {
      expect(
        screen.getByRole("heading", { name: `${entry.role} · ${entry.company}` })
      ).toBeInTheDocument();
      entry.achievements.forEach((achievement) => {
        expect(screen.getByText(achievement)).toBeInTheDocument();
      });
    });
  });
});
