import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SamuraiScrollWidget } from "./SamuraiScrollWidget";

describe("SamuraiScrollWidget", () => {
  it("renders the decorative widget", () => {
    render(<SamuraiScrollWidget />);
    expect(screen.getByTestId("samurai-scroll-widget")).toBeInTheDocument();
  });

  it("is non-interactive and hidden from assistive tech", () => {
    render(<SamuraiScrollWidget />);
    const widget = screen.getByTestId("samurai-scroll-widget");
    expect(widget).toHaveAttribute("aria-hidden", "true");
    expect(widget.className).toContain("pointer-events-none");
  });
});
