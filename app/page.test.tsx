import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home page", () => {
  it("renders the primary landmarks and every section heading", () => {
    render(<Home />);

    expect(screen.getByRole("navigation", { name: "Primary" })).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    expect(screen.getByRole("heading", { name: "Projects that shipped and mattered" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tech stack & skills" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Experience & impact" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Let's build something" })).toBeInTheDocument();
  });
});
