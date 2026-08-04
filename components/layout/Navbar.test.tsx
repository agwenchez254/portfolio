import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Navbar } from "./Navbar";
import { navLinks } from "@/lib/data";

describe("Navbar", () => {
  it("renders every nav link from content data", () => {
    render(<Navbar />);

    navLinks.forEach((link) => {
      expect(screen.getAllByRole("link", { name: link.label }).length).toBeGreaterThan(0);
    });
  });

  it("toggles the mobile menu when the menu button is clicked", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const toggle = screen.getByRole("button", { name: /open menu/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);

    expect(screen.getByRole("button", { name: /close menu/i })).toHaveAttribute(
      "aria-expanded",
      "true"
    );
  });
});
