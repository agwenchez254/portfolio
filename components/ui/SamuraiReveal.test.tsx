import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SamuraiReveal } from "./SamuraiReveal";

describe("SamuraiReveal", () => {
  it("renders its children alongside the decorative samurai glyph", () => {
    render(
      <SamuraiReveal>
        <p>Section content</p>
      </SamuraiReveal>
    );

    expect(screen.getByText("Section content")).toBeInTheDocument();
    expect(screen.getByTestId("samurai-reveal-glyph")).toBeInTheDocument();
  });

  it("hides the glyph from assistive tech", () => {
    render(
      <SamuraiReveal>
        <p>Section content</p>
      </SamuraiReveal>
    );

    const glyphHolder = screen.getByTestId("samurai-reveal-glyph").closest('[aria-hidden="true"]');
    expect(glyphHolder).toBeInTheDocument();
  });
});
