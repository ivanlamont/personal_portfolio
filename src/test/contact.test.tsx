import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ContactForm from "../components/ContactForm";
import { submitContact, validate, type ContactInput } from "../lib/contact";

const good: ContactInput = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  organisation: "Analytical Engines",
  type: "build",
  message: "We need a portfolio accounting platform built properly.",
  website: "",
};

describe("validate", () => {
  it("accepts a complete message", () => expect(validate(good)).toEqual({}));
  it("requires name, a real email and a real message", () => {
    const errors = validate({ ...good, name: " ", email: "nope", message: "hi" });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name"]);
  });
});

describe("submitContact", () => {
  it("posts the fields the existing handler expects", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    const result = await submitContact(good, "https://api.example.com/contact", fetchMock);
    expect(result.ok).toBe(true);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.example.com/contact");
    expect(JSON.parse(init.body)).toMatchObject({ firstName: "Ada Lovelace", email: "ada@example.com", type: "build", comment: good.message });
  });

  it("explains itself when no endpoint is configured", async () => {
    const result = await submitContact(good, "", vi.fn());
    expect(result.ok).toBe(false);
    expect(result.message).toMatch(/ivanlamont@yahoo.com/);
  });

  it("silently drops honeypot submissions", async () => {
    const fetchMock = vi.fn();
    const result = await submitContact({ ...good, website: "spam.example" }, "https://x", fetchMock);
    expect(result.ok).toBe(true);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports a failed request", async () => {
    const result = await submitContact(good, "https://x", vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    expect(result.ok).toBe(false);
  });
});

describe("ContactForm", () => {
  it("shows linked, accessible errors and focuses the first invalid field", async () => {
    render(<ContactForm />);
    await userEvent.click(screen.getByRole("button", { name: "Send message" }));
    const name = screen.getByLabelText("Name");
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAccessibleDescription("Please tell me your name.");
    expect(screen.getByText("I need an email address to reply to.")).toBeInTheDocument();
  });
});
