import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionHeading } from "./SectionHeading";

describe("SectionHeading", () => {
  it("renders the eyebrow, title, and description", () => {
    render(
      <SectionHeading eyebrow="Featured Work" title="Projects" description="A selection of work." />
    );

    expect(screen.getByText("Featured Work")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Projects" })).toBeInTheDocument();
    expect(screen.getByText("A selection of work.")).toBeInTheDocument();
  });

  it("omits the description paragraph when none is provided", () => {
    render(<SectionHeading eyebrow="Toolbox" title="Skills" />);

    expect(screen.getByRole("heading", { name: "Skills" })).toBeInTheDocument();
    expect(screen.queryByText(/description/i)).not.toBeInTheDocument();
  });
});
