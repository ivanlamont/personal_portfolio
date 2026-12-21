import { cloneElement, useRef, useState, type FormEvent, type ReactElement } from "react";
import { enquiryTypes, submitContact, validate, type ContactErrors, type ContactInput } from "../lib/contact";

const EMPTY: ContactInput = { name: "", email: "", organisation: "", type: "build", message: "", website: "" };

export default function ContactForm() {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [sending, setSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (field: keyof ContactInput) => (e: { target: { value: string } }) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    if (touched[field]) setErrors(validate(next));
  };
  const blur = (field: keyof ContactInput) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, message: true });
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSending(true);
    setStatus(null);
    const result = await submitContact(values);
    setSending(false);
    setStatus(result);
    if (result.ok) {
      setValues(EMPTY);
      setTouched({});
    }
  }

  const err = (field: keyof ContactInput) => (touched[field] ? errors[field] : undefined);

  return (
    <form ref={formRef} className="contact-form" onSubmit={onSubmit} noValidate aria-describedby="form-note">
      <p id="form-note" className="contact-form__note">
        All fields except organisation are required.
      </p>
      <div className="field-row">
        <Field label="Name" name="name" error={err("name")}>
          <input id="name" name="name" autoComplete="name" value={values.name} onChange={set("name")} onBlur={blur("name")} />
        </Field>
        <Field label="Email" name="email" error={err("email")}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set("email")}
            onBlur={blur("email")}
          />
        </Field>
      </div>
      <div className="field-row">
        <Field label="Organisation" name="organisation" optional>
          <input
            id="organisation"
            name="organisation"
            autoComplete="organization"
            value={values.organisation}
            onChange={set("organisation")}
          />
        </Field>
        <Field label="What is it about?" name="type">
          <select id="type" name="type" value={values.type} onChange={set("type")}>
            {enquiryTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="The problem, in your words" name="message" error={err("message")}>
        <textarea id="message" name="message" rows={7} value={values.message} onChange={set("message")} onBlur={blur("message")} />
      </Field>
      <div className="contact-form__trap" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
      </div>
      <div className="contact-form__actions">
        <button type="submit" className="button" disabled={sending}>
          {sending ? "Sending…" : "Send message"}
        </button>
        <p className={`contact-form__status${status ? (status.ok ? " is-ok" : " is-error") : ""}`} role="status" aria-live="polite">
          {status?.message}
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  optional,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  optional?: boolean;
  children: ReactElement<Record<string, unknown>>;
}) {
  const errorId = `${name}-error`;
  const control = cloneElement(children, {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    "aria-required": optional ? undefined : true,
  });
  return (
    <div className={`field${error ? " has-error" : ""}`}>
      <label htmlFor={name}>
        {label}
        {optional && <span className="field__optional"> (optional)</span>}
      </label>
      {control}
      {error && (
        <p className="field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}
