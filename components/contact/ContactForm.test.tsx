import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ContactForm } from "./ContactForm";

describe("ContactForm", () => {
  it("shows a validation error when the email field is blurred with invalid input", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    const emailInput = screen.getByLabelText("Email");
    await user.type(emailInput, "not-an-email");
    await user.tab();

    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
  });

  it("does not submit when fields are invalid", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    expect(screen.getByText("Name is required.")).toBeInTheDocument();
    expect(screen.queryByText("Message sent.")).not.toBeInTheDocument();
  });

  it("shows a success state after submitting valid input", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Jamie Chen");
    await user.type(screen.getByLabelText("Email"), "jamie@example.com");
    await user.type(
      screen.getByLabelText("Message"),
      "I'd love to talk about a senior engineering role."
    );

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    expect(screen.getByRole("button", { name: "Sending…" })).toBeDisabled();

    await waitFor(() => expect(screen.getByText("Message sent.")).toBeInTheDocument());
  });
});
