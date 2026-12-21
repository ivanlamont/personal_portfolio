import { useEffect, useRef } from "react";
import { github } from "../content/facts";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LEVELS = [0, 1, 10, 25, 45, 70];
const LEVEL_LABELS = ["None", "1 to 9", "10 to 24", "25 to 44", "45 to 69", "70 or more"];

function level(n: number) {
  let l = 0;
  for (let i = 0; i < LEVELS.length; i++) if (n >= LEVELS[i]) l = i;
  return l;
}

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d;
}

/** Monthly totals derived from the daily calendar. */
export function monthlyTotals() {
  const totals = new Map<string, { label: string; total: number }>();
  github.counts.forEach((n, i) => {
    const d = addDays(github.start, i);
    const key = `${d.getUTCFullYear()}-${d.getUTCMonth()}`;
    const label = `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
    const t = totals.get(key) ?? { label, total: 0 };
    t.total += n;
    totals.set(key, t);
  });
  return [...totals.values()];
}

/**
 * GitHub-style contribution calendar: one column per week, Sunday at the top.
 * Drawn as an SVG that scales with its container; a hidden table carries the data for screen readers.
 */
export function ContributionCalendar() {
  const scrollRef = useRef<HTMLDivElement>(null);
  // On narrow screens the calendar scrolls sideways; start at the most recent weeks.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);
  const cell = 12;
  const gap = 3;
  const left = 30;
  const top = 22;
  const startDow = addDays(github.start, 0).getUTCDay();
  const weeks = Math.ceil((github.counts.length + startDow) / 7);
  const width = left + weeks * (cell + gap);
  const height = top + 7 * (cell + gap);

  const monthLabels: { x: number; label: string }[] = [];
  let lastMonth = -1;
  for (let w = 0; w < weeks; w++) {
    const d = addDays(github.start, w * 7 - startDow + 6);
    if (d.getUTCMonth() !== lastMonth && d.getUTCDate() <= 7) {
      monthLabels.push({ x: left + w * (cell + gap), label: MONTHS[d.getUTCMonth()] });
      lastMonth = d.getUTCMonth();
    }
  }

  const months = monthlyTotals();

  return (
    <figure className="calendar">
      <div className="calendar__scroll" ref={scrollRef} tabIndex={0} role="region" aria-label="Contribution calendar, scrollable">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="calendar__svg"
          role="img"
          aria-label={`Contribution calendar: ${github.total.toLocaleString("en-US")} contributions between December 2025 and December 2026, with activity on ${github.activeDays} of ${github.days} days.`}
        >
          {monthLabels.map((m) => (
            <text key={`${m.label}-${m.x}`} x={m.x} y={12} className="calendar__month">
              {m.label}
            </text>
          ))}
          {["Mon", "Wed", "Fri"].map((d, i) => (
            <text key={d} x={0} y={top + (i * 2 + 1) * (cell + gap) + cell - 2} className="calendar__dow">
              {d}
            </text>
          ))}
          {github.counts.map((n, i) => {
            const pos = i + startDow;
            const w = Math.floor(pos / 7);
            const dow = pos % 7;
            return (
              <rect
                key={i}
                x={left + w * (cell + gap)}
                y={top + dow * (cell + gap)}
                width={cell}
                height={cell}
                rx={2}
                className={`calendar__cell l${level(n)}`}
              >
                <title>{`${addDays(github.start, i).toISOString().slice(0, 10)}: ${n} contributions`}</title>
              </rect>
            );
          })}
        </svg>
      </div>
      <figcaption className="calendar__caption">
        <span>Daily GitHub contributions, {MONTHS[11]} 2025 to {MONTHS[11]} 2026</span>
        <span className="calendar__legend" aria-hidden="true">
          Less
          {LEVELS.map((_, i) => (
            <svg key={i} viewBox="0 0 12 12" className="calendar__key">
              <rect width="12" height="12" rx="2" className={`calendar__cell l${i}`} />
            </svg>
          ))}
          More
        </span>
      </figcaption>
      <table className="visually-hidden">
        <caption>Contributions per month. Shading levels: {LEVEL_LABELS.join(", ")} per day.</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Contributions</th>
          </tr>
        </thead>
        <tbody>
          {months.map((m) => (
            <tr key={m.label}>
              <th scope="row">{m.label}</th>
              <td>{m.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** Calendar-year totals, 2013 to 2026: the "hockey stick". */
export function YearBars() {
  const max = Math.max(...github.byYear.map((y) => y.total));
  return (
    <figure className="yearbars">
      <table className="yearbars__table">
        <caption className="yearbars__caption">GitHub contributions per calendar year</caption>
        <thead className="visually-hidden">
          <tr>
            <th scope="col">Year</th>
            <th scope="col">Contributions</th>
          </tr>
        </thead>
        <tbody>
          {github.byYear.map((y) => (
            <tr key={y.year} className={y.year === 2026 ? "is-now" : undefined}>
              <th scope="row">{y.year}</th>
              <td>
                <span className="yearbars__bar" style={{ height: `${Math.max((y.total / max) * 100, y.total ? 1.2 : 0)}%` }} aria-hidden="true" />
                <span className="yearbars__value">{y.total.toLocaleString("en-US")}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** Horizontal bars in a real table: a share of a total, or a count out of a maximum. */
export function BarTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: [string, string];
  rows: { name: string; value: number; max: number; display: string; part?: number }[];
}) {
  return (
    <table className="bartable">
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">{columns[0]}</th>
          <th scope="col">{columns[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.name}>
            <th scope="row">{r.name}</th>
            <td>
              <div className="bartable__cell">
              <span className="bartable__track" aria-hidden="true">
                <span className="bartable__whole" style={{ width: `${(r.max ? r.value / r.max : 0) * 100}%` }}>
                  {r.part !== undefined && (
                    <span className="bartable__part" style={{ width: `${(r.part / r.value) * 100}%` }} />
                  )}
                </span>
              </span>
              <span className="bartable__value">{r.display}</span>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
