import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Pricing } from "./Pricing";
import { pricingTiers } from "@/lib/data";

describe("Pricing section", () => {
  it("renders every tier's name, price, and features", () => {
    render(<Pricing />);

    pricingTiers.forEach((tier) => {
      expect(screen.getByRole("heading", { name: tier.name })).toBeInTheDocument();
      expect(screen.getByText(tier.price)).toBeInTheDocument();
      tier.features.forEach((feature) => {
        expect(screen.getByText(feature)).toBeInTheDocument();
      });
      expect(screen.getByRole("link", { name: tier.ctaLabel })).toHaveAttribute("href", "#contact");
    });
  });

  it("marks the highlighted tier as recommended", () => {
    render(<Pricing />);
    expect(screen.getByText("Recommended")).toBeInTheDocument();
  });
});
