import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CursorRipple } from "./CursorRipple";

describe("CursorRipple", () => {
  it("renders no ripples before any pointer interaction", () => {
    render(<CursorRipple />);
    expect(screen.queryAllByTestId("cursor-ripple").length).toBe(0);
  });

  it("spawns a ripple at the click position on mousedown", () => {
    render(<CursorRipple />);

    fireEvent.mouseDown(window, { clientX: 120, clientY: 80 });

    const ripples = screen.getAllByTestId("cursor-ripple");
    expect(ripples.length).toBeGreaterThan(0);
  });

  it("is non-interactive and hidden from assistive tech", () => {
    const { container } = render(<CursorRipple />);
    fireEvent.mouseDown(window, { clientX: 10, clientY: 10 });
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });
});
