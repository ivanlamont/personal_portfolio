/**
 * Contact submission. The browser never holds email or cloud credentials:
 * it POSTs JSON to VITE_CONTACT_ENDPOINT, a server-side handler that sends the mail.
 * The payload keeps the field names the existing handler expects (firstName, email, type, comment).
 */
export type ContactInput = {
  name: string;
  email: string;
  organisation: string;
  type: string;
  message: string;
  /** Honeypot. Real people never see or fill this field. */
  website: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const enquiryTypes = [
  { value: "build", label: "A platform or product to build" },
  { value: "rescue", label: "A system or project that needs rescuing" },
  { value: "advisory", label: "Advisory, board or leadership conversation" },
  { value: "ai", label: "Bringing Claude and AI agents into production" },
  { value: "other", label: "Something else" },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (!input.name.trim()) errors.name = "Please tell me your name.";
  if (!input.email.trim()) errors.email = "I need an email address to reply to.";
  else if (!EMAIL.test(input.email.trim())) errors.email = "That email address doesn’t look right.";
  if (input.message.trim().length < 30) errors.message = "A sentence or two, please: at least 30 characters.";
  return errors;
}

export type SubmitResult = { ok: boolean; message: string };

export async function submitContact(
  input: ContactInput,
  endpoint: string | undefined = import.meta.env.VITE_CONTACT_ENDPOINT,
  fetchImpl: typeof fetch = fetch,
): Promise<SubmitResult> {
  if (input.website) return { ok: true, message: "Thank you. Your message is on its way." };
  if (!endpoint) {
    return {
      ok: false,
      message: "The contact form isn’t connected yet. Please email ivanlamont@yahoo.com directly.",
    };
  }
  try {
    const response = await fetchImpl(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: input.name.trim(),
        email: input.email.trim(),
        organisation: input.organisation.trim(),
        type: input.type,
        comment: input.message.trim(),
      }),
    });
    if (!response.ok) throw new Error(String(response.status));
    return { ok: true, message: `Thank you, ${input.name.trim().split(" ")[0]}. I read every message and will reply personally.` };
  } catch {
    return {
      ok: false,
      message: "Something went wrong sending that. Please try again, or email ivanlamont@yahoo.com.",
    };
  }
}
