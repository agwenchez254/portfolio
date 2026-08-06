import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FloatingShapes } from "./FloatingShapes";

describe("FloatingShapes", () => {
  it("renders a set of decorative shapes", () => {
    render(<FloatingShapes />);
    expect(screen.getAllByTestId("floating-shape").length).toBeGreaterThan(0);
  });

  it("is hidden from assistive tech", () => {
    const { container } = render(<FloatingShapes />);
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });
});
