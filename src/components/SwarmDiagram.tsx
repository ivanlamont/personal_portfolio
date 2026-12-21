import { useId } from "react";

/**
 * The agent-group pattern as a flow: a spoken instruction crosses from the continuous world
 * (speech, free text) into the discrete one (a confirmed, structured record) under watch.
 * Plain HTML so it reads in order to a screen reader and reflows on a phone.
 */
type Node = {
  k: string;
  who: string;
  t: string;
  d: string;
  zone: "continuous" | "discrete";
  kind: "person" | "agent" | "data" | "code";
};

const NODES: Node[] = [
  {
    k: "01",
    who: "Client",
    t: "Says what they want",
    d: "\u201cBuy, uh, five hundred Apple. At market, I think.\u201d",
    zone: "continuous",
    kind: "person",
  },
  {
    k: "02",
    who: "Interpreting agent",
    t: "Proposes, never acts",
    d: "One narrow job, no tools of its own. It turns the words into a candidate instruction.",
    zone: "continuous",
    kind: "agent",
  },
  {
    k: "03",
    who: "Structured candidate",
    t: "Buy · 500 · AAPL · Market",
    d: "Discrete fields against a fixed schema. Nothing has happened yet.",
    zone: "discrete",
    kind: "data",
  },
  {
    k: "04",
    who: "Monitoring agent",
    t: "Did they really say that?",
    d: "A separate agent checks the candidate against the transcript. It confirms, rejects or escalates; when in doubt, it does not confirm.",
    zone: "discrete",
    kind: "agent",
  },
  {
    k: "05",
    who: "Deterministic code",
    t: "Reads it back, then executes",
    d: "Schema, entitlements and risk tier are checked in code. The client hears the order read back and confirms it explicitly.",
    zone: "discrete",
    kind: "code",
  },
  {
    k: "06",
    who: "People",
    t: "On the record",
    d: "Every proposal, verdict and refusal goes to an audit trail, so a person or an auditor can reconstruct exactly what was said and done.",
    zone: "discrete",
    kind: "person",
  },
];

export default function SwarmDiagram({ tone }: { tone?: "night" }) {
  const captionId = useId();
  return (
    <figure className={`swarm${tone ? ` swarm--${tone}` : ""}`} aria-labelledby={captionId}>
      <div className="swarm__zones" aria-hidden="true">
        <span className="swarm__zone swarm__zone--continuous">Continuous: speech, free text</span>
        <span className="swarm__zone swarm__zone--discrete">Discrete: a confirmed, structured instruction</span>
      </div>
      <ol className="swarm__flow">
        {NODES.map((n, i) => (
          <li key={n.k} className={`swarm__node swarm__node--${n.kind} swarm__node--${n.zone}`}>
            {i === 2 && (
              <p className="swarm__boundary">
                <span>The boundary.</span> Ambiguity stops here.
              </p>
            )}
            <p className="swarm__who">
              <span className="swarm__n" aria-hidden="true">
                {n.k}
              </span>{" "}
              {n.who}
              <span className="visually-hidden">
                {" "}
                ({n.zone === "continuous" ? "continuous side" : "discrete side"})
              </span>
            </p>
            <p className="swarm__t">{n.t}</p>
            <p className="swarm__d">{n.d}</p>
          </li>
        ))}
      </ol>
      <p className="swarm__reject">
        <span className="swarm__reject-k">If the monitor rejects or is unsure</span> nothing executes. The agent asks
        again, or the call goes to a person. If the monitor can&rsquo;t answer in time, read-only requests continue
        under the deterministic guards; anything that writes or trades waits.
      </p>
      <figcaption id={captionId} className="swarm__caption">
        An illustrative trade instruction, followed from the spoken word to an executed, audited record.
      </figcaption>
    </figure>
  );
}
