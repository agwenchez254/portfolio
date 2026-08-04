import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "./Footer";
import { profile } from "@/lib/data";

describe("Footer", () => {
  it("renders the profile name and social links", () => {
    render(<Footer />);

    expect(screen.getByText(new RegExp(profile.name))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", profile.github);
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      profile.linkedin
    );
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      `mailto:${profile.email}`
    );
  });
});
