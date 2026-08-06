import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MouseSpotlight } from "./MouseSpotlight";

describe("MouseSpotlight", () => {
  it("renders a spotlight glow only when the pointer is within its container bounds", () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      left: 0,
      right: 500,
      top: 0,
      bottom: 500,
      width: 500,
      height: 500,
      x: 0,
      y: 0,
      toJSON: () => {},
    } as DOMRect);

    render(<MouseSpotlight />);
    expect(screen.queryByTestId("mouse-spotlight")).not.toBeInTheDocument();

    fireEvent.mouseMove(window, { clientX: 120, clientY: 80 });

    expect(screen.getByTestId("mouse-spotlight")).toBeInTheDocument();
  });

  it("is hidden from assistive tech and non-interactive", () => {
    const { container } = render(<MouseSpotlight />);
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });
});
