import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { claudeShare, github, headlineFigures } from "../content/facts";

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return f === "test" || f === "assets" ? [] : files(p);
    return /\.(tsx?|json|css)$/.test(f) ? [p] : [];
  });
}

const sources = [...files("src"), "index.html", "scripts/prerender.mjs"].map((f) => ({
  f,
  text: readFileSync(f, "utf-8"),
}));

// Claims the site must never make (see the research dossier and Ivan's corrections).
const forbidden: [RegExp, string][] = [
  [/University of Texas|UT[ -]Austin|\bAustin\b/i, "No unearned credentials; Austin is not his location"],
  [/CTO,? (of )?ARX|ARX[^.]{0,40}Chief Technology/i, "He is not CTO of ARX Prime Brokerage"],
  [/President (and|&amp;|&) (CTO|Chief)/, "Lead with CTO, Dangan Technology, not President & CTO"],
  [/Ringer[^.]{0,60}contribut|contribut[^.]{0,60}Ringer/i, "He uses Ringer; he is not a contributor"],
  [/Kafka|Aspire/, "Not current tools"],
  [/\bGCP\b|Google Cloud/, "No GCP adapter has been verified"],
  [/twenty-five years|\b25 years/i, "Tenure is 35 years, and it lives in one constant (facts.ts: tenure)"],
  [/founding engineer/i, "He was CTO of GoCar in 2004"],
  [/\bWe build\b|\bOur first customer\b|number we send/i, "Ivan speaks for himself, not as Dangan or ARX"],
];

describe("content guard", () => {
  it.each(forbidden)("never matches %s", (pattern, why) => {
    const hits = sources.filter((s) => pattern.test(s.text)).map((s) => s.f);
    expect(hits, why).toEqual([]);
  });

  it("gives every headline figure a source", () => {
    headlineFigures.forEach((f) => expect(f.source.length).toBeGreaterThan(10));
  });

  it("keeps the contribution data consistent", () => {
    expect(github.counts.length).toBe(github.days);
    expect(github.counts.reduce((a, b) => a + b, 0)).toBe(github.total);
    expect(github.total).toBeGreaterThanOrEqual(9400);
    claudeShare.forEach((r) => expect(r.claude).toBeLessThanOrEqual(r.total));
  });
});
