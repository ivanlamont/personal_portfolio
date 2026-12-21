const STEPS = [
  { k: "Record", t: "One ledger", d: "Every number comes from one set of books, append-only, with full history." },
  { k: "Compute", t: "Deterministic services", d: "Plain, tested code does the arithmetic. No model ever decides a number." },
  { k: "Orchestrate", t: "Agents work in groups", d: "Each agent has one job, and a monitoring agent checks the others. They explain and cite; they never decide." },
  { k: "Confirm", t: "A person decides", d: "Anything that matters is confirmed by a human before it happens." },
  { k: "Verify", t: "An auditor checks", d: "An arm’s-length auditor re-derives the output, to the penny." },
];

export default function Doctrine({ tone }: { tone?: "night" }) {
  return (
    <ol className={`doctrine${tone ? ` doctrine--${tone}` : ""}`} aria-label="How the platform is built, in five steps">
      {STEPS.map((s, i) => (
        <li key={s.k} className="doctrine__step">
          <p className="doctrine__k">
            <span className="doctrine__n">{String(i + 1).padStart(2, "0")}</span> {s.k}
          </p>
          <p className="doctrine__t">{s.t}</p>
          <p className="doctrine__d">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}
