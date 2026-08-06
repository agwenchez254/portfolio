import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CursorTrail } from "./CursorTrail";

describe("CursorTrail", () => {
  it("renders the trail dots", () => {
    render(<CursorTrail />);
    expect(screen.getAllByTestId("cursor-trail-dot").length).toBeGreaterThan(0);
  });

  it("is non-interactive and hidden from assistive tech", () => {
    const { container } = render(<CursorTrail />);
    fireEvent.mouseMove(window, { clientX: 50, clientY: 60 });
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });
});
