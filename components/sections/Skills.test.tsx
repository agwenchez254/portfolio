import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Skills } from "./Skills";
import { skillCategories } from "@/lib/data";

describe("Skills section", () => {
  it("renders every category and every skill from the content data", () => {
    render(<Skills />);

    skillCategories.forEach((category) => {
      expect(screen.getByText(category.category)).toBeInTheDocument();
      category.skills.forEach((skill) => {
        expect(screen.getAllByText(skill).length).toBeGreaterThan(0);
      });
    });
  });
});
