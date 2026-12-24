import { Link } from "react-router";
import { Arrow, Picture, PullQuote, SectionHead } from "../components/Editorial";
import { BarTable, YearBars } from "../components/Charts";
import { claudeShare, github } from "../content/facts";
import { images } from "../content/images.gen";
import SwarmDiagram from "../components/SwarmDiagram";

const METHOD = [
  {
    t: "Write the specification, not the code.",
    d: "Every major repository has a CLAUDE.md that sets out the architecture, the rules and the definition of done. Investrlot adds 18 path-scoped rule files and written plans for its larger issues. Some specifications are addressed directly to an autonomous agent: one is the blueprint for a whole family of market-data loaders.",
    e: "CLAUDE.md or .claude/ configuration in 14+ repositories",
  },
  {
    t: "Run the work in parallel.",
    d: "One git worktree per issue, each with its own Claude Code session, so a dozen changes move forward at once instead of one at a time. Investrlot has run around 30 concurrent worktrees; The ARC used 21 parallel subagent worktrees.",
    e: "~30 concurrent worktrees on Investrlot",
  },
  {
    t: "Make the tests the contract.",
    d: "Nothing merges because a model says it’s done. It merges because tens of thousands of tests pass, CI is green and the merge queue agrees. Browser-driven end-to-end checks run through the Playwright MCP server. For larger batches I use a verified-swarm workflow: a frontier model writes the spec and reviews; cheaper workers run in parallel against real check commands.",
    e: "~29,000 automated test cases across the platform",
  },
  {
    t: "Keep a person accountable.",
    d: "I read the diffs, I make the architectural calls, and my name is on every commit. Claude’s name is on most of them too, in a Co-Authored-By trailer, because provenance matters and I’d rather be precise about who did what.",
    e: "2,886 co-authored commits across 22 repositories",
  },
];

const IN_PRODUCT = [
  {
    where: "The ARC",
    what: "Extracts people, firms and commitments from notes and meetings, with confidence and source; answers questions with citations; drafts CRM updates, emails and meetings for a person to approve.",
    how: "Claude on Amazon Bedrock",
  },
  {
    where: "Investrlot",
    what: "A natural-language AI Query agent scoped server-side to the user’s own books; an EDGAR research agent for security classification, with a model bake-off harness and cost tracking.",
    how: "Anthropic SDK, Bedrock or Azure AI Foundry, behind a provider abstraction",
  },
  {
    where: "Auditor",
    what: "Discovers an application’s interface the way a new user would, so the deterministic checks can verify every report. It never judges a number.",
    how: "Claude on Amazon Bedrock",
  },
  {
    where: "AgentKit",
    what: "The agent-group framework: narrow role agents, a monitoring agent that checks them, and the deterministic guards that sit in front of both.",
    how: "Claude Haiku",
  },
  {
    where: "Concierge",
    what: "Conversational intelligence for a multi-tenant voice platform, from first hello to verified caller.",
    how: "Claude Haiku on Amazon Bedrock",
  },
];

export default function AI() {
  return (
    <>
      <header className="page-head page-head--ai">
        <div className="wrap ai-head">
          <div>
            <p className="kicker">Building with Claude</p>
            <h1 className="page-head__title">
              One engineer. <em>The output of a team.</em>
            </h1>
            <p className="page-head__dek">
              In 2026 I shipped fourteen platform repositories, around 29,000 automated tests and more than 9,400
              contributions. Claude Code is how, with OpenAI Codex and Cursor alongside it. Here is the method, the agent groups I trust with a client&rsquo;s
              instructions, the evidence, and the rules I don&rsquo;t bend.
            </p>
          </div>
          <figure className="ai-head__figure">
            <Picture
              image={images.desk}
              alt="Ivan Lamont in glasses and a striped shirt at his home desk, a monitor of build results beside him."
              sizes="(min-width: 960px) 40vw, 100vw"
              priority
              className="ai-head__img"
            />
          </figure>
        </div>
      </header>

      <section className="section" aria-labelledby="shift-title">
        <div className="wrap narrow">
          <h2 id="shift-title" className="visually-hidden">
            The shift
          </h2>
          <PullQuote cite="Ivan Lamont">
            We have recently passed an inflection point where LLMs can easily match a requirements document with
            industry best practices, and create in hours a system that only a year or two ago would have taken months
            to craft.
          </PullQuote>
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="method-title">
        <div className="wrap">
          <SectionHead num="01" kicker="The method" title="How one person ships at the pace of a team." id="method-title">
            <p>
              Speed is the easy part. The hard part is speed you can trust with a client&rsquo;s money. That comes
              from four habits, applied every day.
            </p>
          </SectionHead>
          <ol className="method">
            {METHOD.map((m, i) => (
              <li key={m.t} className="method__step">
                <p className="method__n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3 className="method__t">{m.t}</h3>
                  <p className="method__d">{m.d}</p>
                  <p className="evidence">{m.e}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="night" id="agent-groups" aria-labelledby="swarm-title">
        <div className="wrap">
          <SectionHead num="02" kicker="Agent groups" title="Agents work in groups. None of them works alone." id="swarm-title">
            <p>
              Most people give one model the whole job and hope. I split the work across a group of agents, each
              delegated one narrow task, and put a separate agent in charge of checking the others. It is how I keep
              hallucination out of the pipeline, and how data is monitored and handled securely at every step. Of
              everything I do with AI, it is the technique I lean on most.
            </p>
          </SectionHead>
          <SwarmDiagram tone="night" />
          <ul className="swarm-points">
            <li>
              <h3>Delegate: one job per agent.</h3>
              <p>
                On a phone call, one agent answers balance and portfolio questions, another collects the details of a
                trade, another runs the identity check. They hold no tools of their own. Only the platform moves work
                from one to the next, through the same gates as any other action.
              </p>
            </li>
            <li>
              <h3>Monitor: a second agent checks the first.</h3>
              <p>
                A separate monitoring agent, a small and fast Claude model, reviews what was said and what is about to
                happen. It allows, refuses or escalates. An answer it can&rsquo;t read, or two that disagree, is never
                taken as permission: ambiguity resolves against acting.
              </p>
            </li>
            <li>
              <h3>Cross the boundary under watch.</h3>
              <p>
                Speech is continuous: hedges, half-sentences, numbers that sound alike. An instruction is discrete:
                side, symbol, quantity. Where one becomes the other, a misheard word turns into a wrong trade, so that
                crossing gets the most scrutiny: a structured candidate, an independent check, a read-back and an
                explicit yes.
              </p>
            </li>
            <li>
              <h3>Facts go out verbatim.</h3>
              <p>
                Balances, prices and dates come from deterministic systems, and they must reach the client unaltered.
                A guard in code compares what the agent is about to say with the authoritative figures; a rounded or
                paraphrased number is refused before it is spoken.
              </p>
            </li>
            <li>
              <h3>Data stays in its lane.</h3>
              <p>
                Each agent sees only what its job needs, scoped to the caller&rsquo;s proven identity. Anything the
                model returns that might quote a client is treated as sensitive. Quotas, strikes and a kill switch
                sit behind the whole group.
              </p>
            </li>
            <li>
              <h3>Built once, used everywhere.</h3>
              <p>
                AgentKit, the framework I built for this, packages the pattern. Concierge&rsquo;s voice desk runs on
                it, and so do the AI surfaces in Investrlot and The ARC. I build software the same way: a frontier
                model plans and reviews while a swarm of workers runs against real checks.
              </p>
            </li>
          </ul>
          <PullQuote cite="Ivan Lamont" className="swarm-quote">
            LLM misinterpretation or ambiguity is not acceptable, and the best way to monitor or handle this is using
            agents.
          </PullQuote>
        </div>
      </section>

      <section className="section section--paper2" aria-labelledby="evidence-title">
        <div className="wrap">
          <SectionHead num="03" kicker="The evidence" title="Thousands of commits, with the co-author on the record." id="evidence-title">
            <p>
              Commit trailers name the models I worked with through the year: Claude Opus 4.7 with its million-token
              context, then Opus 4.8, Opus 5 and Opus 5.5.
            </p>
          </SectionHead>
          <div className="evidence-grid">
            <div>
              <BarTable
                caption="Share of each repository’s commits co-authored with Claude"
                columns={["Repository", "Claude co-authored / total"]}
                rows={claudeShare.map((r) => ({
                  name: r.repo,
                  value: r.total,
                  part: r.claude,
                  max: r.total,
                  display: `${r.claude.toLocaleString("en-US")} / ${r.total.toLocaleString("en-US")}`,
                }))}
              />
              <p className="bar-legend" aria-hidden="true">
                <span className="bar-legend__swatch bar-legend__swatch--part" /> Co-authored with Claude
                <span className="bar-legend__swatch" /> Other commits
              </p>
            </div>
            <div>
              <YearBars />
              <p className="evidence">
                {github.byYear.at(-1)?.total.toLocaleString("en-US")} contributions in calendar 2026. Before 2024 my
                work lived on employers&rsquo; systems, not my personal GitHub; the step change is in where the work
                happens as much as how much of it there is.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="product-title">
        <div className="wrap">
          <SectionHead num="04" kicker="Claude inside the product" title="Agents in regulated software, each with a narrow job." id="product-title">
            <p>
              Claude isn&rsquo;t just how the platform is written; it runs inside it. Each agent is sized to its job,
              scoped to the user&rsquo;s own data, and never trusted with the arithmetic.
            </p>
          </SectionHead>
          <div className="agents" role="list">
            {IN_PRODUCT.map((a) => (
              <article key={a.where} className="agent" role="listitem">
                <h3 className="agent__where">{a.where}</h3>
                <p className="agent__what">{a.what}</p>
                <p className="agent__how">{a.how}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="night" aria-labelledby="guard-title">
        <div className="wrap guard">
          <SectionHead num="05" kicker="Guardrails" title="The model is never the security boundary." id="guard-title">
            <p>
              Prompt injection is a when, not an if. So every agent sits inside deterministic code that decides what it
              is allowed to read, write or trigger, and that fails closed. The agent group above works inside these
              walls, never instead of them.
            </p>
          </SectionHead>
          <ul className="rules">
            <li>
              <span className="rules__k">Guard first</span> A deterministic guard pipeline screens every request
              before a model sees it; a Claude Haiku monitor watches behind it.
            </li>
            <li>
              <span className="rules__k">Tiered and fail-closed</span> Read, Write and Privileged tiers. Anything
              unclassified is refused.
            </li>
            <li>
              <span className="rules__k">Accountable</span> An abuse ledger records every refusal, with a kill switch
              that stops an agent outright.
            </li>
            <li>
              <span className="rules__k">Scoped</span> Agents see only the books and records the signed-in user is
              entitled to, enforced server-side.
            </li>
            <li>
              <span className="rules__k">Human in the loop</span> Agents propose; a person approves anything that
              changes a record or reaches a client.
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="voice-title">
        <div className="wrap split">
          <SectionHead num="06" kicker="Voice AI in production" title="A call centre, replaced." id="voice-title" />
          <div className="prose">
            <p className="lead">
              For a direct-to-consumer e-commerce brand, I built a voice agent that answers the phone, takes orders and
              looks after customers. It replaced the call centre in full and is live in production.
            </p>
            <p>
              Calls arrive over Twilio Media Streams and are relayed to ElevenLabs Conversational AI. The agent can
              look up customers and orders, take payment through the client&rsquo;s gateway, and handle interruptions
              the way a person would. The same agent works as the chatbot on the brand&rsquo;s Shopify and BigCommerce
              stores. It runs on AWS Fargate, with parallel UAT deployments for safe change.
            </p>
            <p>
              That work became Concierge, the platform&rsquo;s own voice layer, with an identity ladder from anonymous
              caller to verified customer to voice-print verified, and the voice biometrics running locally.
            </p>
            <p className="evidence">voice_agent: 183 commits, Dec 2025 to May 2026 · Concierge: 275 commits, ~1,441 tests</p>
          </div>
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="research-title">
        <div className="wrap split">
          <SectionHead num="07" kicker="Research" title="Teaching an AI to work air traffic control." id="research-title" />
          <div className="prose">
            <p className="lead">
              AI-ATC is a hierarchical reinforcement-learning system: a controller agent, trained with PPO and a
              curriculum across phases of flight, issues clearances to simulated pilots flying physics-based aircraft.
            </p>
            <p>
              It brings together two of my interests: I&rsquo;m an instrument-rated commercial pilot, and I&rsquo;ve
              been building air-traffic simulators with speech recognition for about fifteen years. This one has a full
              .NET platform around the learning code, with live traffic data, an ARINC 424 navigation-data loader and
              Azure speech. The public face is <em>Approach Controller</em>, where people can try their hand against
              the AI controller.
            </p>
            <p>
              &ldquo;It turns out the hard part is building the model of aircraft, airports, approaches, and the
              weather.&rdquo;
            </p>
            <p className="ai-links">
              <a className="textlink" href="https://github.com/ivanlamont/AI-ATC" rel="noopener" target="_blank">
                AI-ATC on GitHub <Arrow />
              </a>
              <a className="textlink" href="https://approachcontroller.com" rel="noopener" target="_blank">
                approachcontroller.com <Arrow />
              </a>
            </p>
            <p className="evidence">Public repository: 111 commits, Jan to Mar 2026 · gymnasium, Stable-Baselines3, Blazor, gRPC</p>
          </div>
        </div>
      </section>

      <section className="section section--paper2" aria-labelledby="cred-title">
        <div className="wrap">
          <SectionHead num="08" kicker="Credentials" title="Certified, and still studying." id="cred-title" />
          <ul className="creds">
            <li>
              <span className="creds__year">2023</span>
              <span className="creds__name">Certified TensorFlow Developer</span>
              <span className="creds__by">TensorFlow</span>
            </li>
            <li>
              <span className="creds__year">2023</span>
              <span className="creds__name">
                <a href="https://www.credly.com/badges/396fea86-89e6-453c-9ad3-ba0389f37e84/linked_in_profile" rel="noopener" target="_blank">
                  AWS Certified Cloud Practitioner
                </a>
              </span>
              <span className="creds__by">Amazon Web Services</span>
            </li>
            <li>
              <span className="creds__year">2026</span>
              <span className="creds__name">Azure Developer Associate</span>
              <span className="creds__by">Microsoft</span>
            </li>
          </ul>
          <p className="creds__more">
            For systematic trading research I work through Stefan Jansen&rsquo;s <em>Machine Learning for Algorithmic
            Trading</em>, with my own extensions to its market-data tooling.{" "}
            <Link to="/work" className="inline-link">
              See what the method produced
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
