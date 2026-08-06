import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LaptopCodeVisual } from "./LaptopCodeVisual";
import { profile } from "@/lib/data";

describe("LaptopCodeVisual", () => {
  it("renders the decorative laptop mockup", () => {
    render(<LaptopCodeVisual />);
    const visual = screen.getByTestId("laptop-code-visual");
    expect(visual).toBeInTheDocument();
    expect(visual).toHaveAttribute("aria-hidden", "true");
  });

  it("renders readable terminal output referencing the profile", () => {
    render(<LaptopCodeVisual />);
    expect(screen.getByText(profile.nickName)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(profile.name))).toBeInTheDocument();
    expect(screen.getByText(/years/i)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(profile.role))).toBeInTheDocument();
  });
});
