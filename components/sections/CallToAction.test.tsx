import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CallToAction } from "./CallToAction";

describe("CallToAction section", () => {
  it("renders the pitch headline and a link to the contact form", () => {
    render(<CallToAction />);

    expect(screen.getByRole("heading", { name: /let's build your next release/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /let's talk/i })).toHaveAttribute("href", "#contact");
  });
});
