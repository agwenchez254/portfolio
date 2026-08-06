import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FloatingTechBadges } from "./FloatingTechBadges";

describe("FloatingTechBadges", () => {
  it("renders a set of decorative tech badges", () => {
    render(<FloatingTechBadges />);
    expect(screen.getAllByTestId("floating-tech-badge").length).toBeGreaterThan(0);
  });

  it("is hidden from assistive tech", () => {
    const { container } = render(<FloatingTechBadges />);
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });
});
