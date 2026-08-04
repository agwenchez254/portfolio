import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Contact } from "./Contact";
import { profile } from "@/lib/data";

describe("Contact section", () => {
  it("renders the mailto fallback and social links", () => {
    render(<Contact />);

    expect(screen.getByText(profile.email)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", profile.github);
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
  });
});
