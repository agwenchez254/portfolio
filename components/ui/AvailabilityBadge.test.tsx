import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AvailabilityBadge } from "./AvailabilityBadge";

describe("AvailabilityBadge", () => {
  it("renders the provided label with a status role", () => {
    render(<AvailabilityBadge label="Open to opportunities" />);

    const badge = screen.getByRole("status");
    expect(badge).toHaveTextContent("Open to opportunities");
  });
});
