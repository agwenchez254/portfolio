import { describe, expect, it } from "vitest";
import { validateEmail, validateMessage, validateName } from "./validation";

describe("validateName", () => {
  it("rejects an empty name", () => {
    expect(validateName("")).toEqual({ valid: false, message: "Name is required." });
  });

  it("rejects a name shorter than 2 characters", () => {
    expect(validateName("A")).toEqual({
      valid: false,
      message: "Name must be at least 2 characters.",
    });
  });

  it("accepts a valid name", () => {
    expect(validateName("Jamie Chen")).toEqual({ valid: true });
  });
});

describe("validateEmail", () => {
  it("rejects an empty email", () => {
    expect(validateEmail("")).toEqual({ valid: false, message: "Email is required." });
  });

  it("rejects a malformed email", () => {
    expect(validateEmail("not-an-email")).toEqual({
      valid: false,
      message: "Enter a valid email address.",
    });
  });

  it("accepts a valid email", () => {
    expect(validateEmail("jamie@example.com")).toEqual({ valid: true });
  });
});

describe("validateMessage", () => {
  it("rejects an empty message", () => {
    expect(validateMessage("")).toEqual({ valid: false, message: "Message is required." });
  });

  it("rejects a message shorter than 10 characters", () => {
    expect(validateMessage("too short")).toEqual({
      valid: false,
      message: "Message must be at least 10 characters.",
    });
  });

  it("accepts a valid message", () => {
    expect(validateMessage("I'd love to talk about a role on your team.")).toEqual({
      valid: true,
    });
  });
});
