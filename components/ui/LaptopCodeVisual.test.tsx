import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LaptopCodeVisual } from "./LaptopCodeVisual";

describe("LaptopCodeVisual", () => {
  it("renders the decorative laptop mockup", () => {
    render(<LaptopCodeVisual />);
    const visual = screen.getByTestId("laptop-code-visual");
    expect(visual).toBeInTheDocument();
    expect(visual).toHaveAttribute("aria-hidden", "true");
  });
});
