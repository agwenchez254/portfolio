import { describe, expect, it } from "vitest";
import { experience, navLinks, profile, projects, skillCategories } from "./data";

describe("content data", () => {
  it("defines a non-empty profile", () => {
    expect(profile.name.length).toBeGreaterThan(0);
    expect(profile.email).toContain("@");
    expect(profile.resumeUrl).toBe("/resume.pdf");
  });

  it("defines at least 3 projects with required fields", () => {
    expect(projects.length).toBeGreaterThanOrEqual(3);
    projects.forEach((project) => {
      expect(project.title.length).toBeGreaterThan(0);
      expect(project.tags.length).toBeGreaterThan(0);
      expect(project.metrics.length).toBeGreaterThan(0);
      if (project.liveUrl) {
        expect(project.liveUrl).toMatch(/^https?:\/\//);
      }
      if (project.githubUrl) {
        expect(project.githubUrl).toMatch(/^https?:\/\//);
      }
    });
  });

  it("defines exactly 4 skill categories matching the spec", () => {
    const categoryNames = skillCategories.map((category) => category.category);
    expect(categoryNames).toEqual([
      "Frontend",
      "Backend",
      "Data & Storage",
      "Cloud & DevOps",
    ]);
  });

  it("defines at least one experience entry with achievements", () => {
    expect(experience.length).toBeGreaterThan(0);
    experience.forEach((entry) => {
      expect(entry.achievements.length).toBeGreaterThan(0);
    });
  });

  it("defines nav links pointing to in-page anchors", () => {
    navLinks.forEach((link) => {
      expect(link.href.startsWith("#")).toBe(true);
    });
  });
});
