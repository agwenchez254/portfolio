import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./Hero";
import { profile } from "@/lib/data";

describe("Hero", () => {
  it("renders the tagline, bio, and primary CTAs", () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { name: profile.tagline })).toBeInTheDocument();
    expect(screen.getByText(profile.bio)).toBeInTheDocument();

    const viewWork = screen.getByRole("link", { name: "View Work" });
    expect(viewWork).toHaveAttribute("href", "#projects");

    const resume = screen.getByRole("link", { name: "Download Resume" });
    expect(resume).toHaveAttribute("href", profile.resumeUrl);
    expect(resume).toHaveAttribute("download");
  });
});
