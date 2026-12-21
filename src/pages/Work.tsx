import type { ReactNode } from "react";
import { Link } from "react-router";
import { Arrow, PullQuote, SectionHead, StatValue } from "../components/Editorial";
import { BarTable } from "../components/Charts";
import Doctrine from "../components/Doctrine";
import { aws, azure, toolsInUse, toolsRepoCount } from "../content/facts";

type Proof = [string, string];

function CaseFile({
  id,
  n,
  kind,
  name,
  tagline,
  proof,
  period,
  children,
}: {
  id: string;
  n: string;
  kind: string;
  name: string;
  tagline: string;
  proof: Proof[];
  period: string;
  children: ReactNode;
}) {
  return (
    <article className="case" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap case__grid">
        <header className="case__side">
          <p className="rubric">
            <span className="rubric__num">{n}</span>
            <span>{kind}</span>
          </p>
          <h2 id={`${id}-title`} className="case__name">
            {name}
          </h2>
          <p className="case__tagline">{tagline}</p>
          <dl className="case__proof">
            {proof.map(([v, l]) => (
              <div key={l}>
                <dt>{l}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="evidence">{period}</p>
        </header>
        <div className="case__body prose">{children}</div>
      </div>
    </article>
  );
}

const SUPPORTING = [
  {
    name: "Auditor",
    line: "An arm’s-length, black-box auditor. It signs in like a user, discovers the interface, seeds synthetic trades on non-production systems, then checks every report on desktop and phone against an independent shadow accounting engine and 21 deterministic checks.",
    proof: "134 commits · ~55K lines · ~593 tests",
    rule: "\u201cThe LLM must never decide whether a number is right.\u201d",
  },
  {
    name: "Concierge",
    line: "A multi-tenant voice and conversational-AI platform. Inbound calls route to a CRM hand-off or straight into Investrlot skills, behind an identity ladder from anonymous to voice-print verified, with biometrics running locally.",
    proof: "275 commits · ~73K lines · ~1,441 tests",
  },
  {
    name: "AgentKit",
    line: "The shared agent-security framework: a deterministic guard pipeline, then a Claude Haiku monitor; a fail-closed Read, Write and Privileged policy; an abuse ledger with a kill switch. Shipped as NuGet packages.",
    proof: "30 commits · NuGet packages",
    rule: "\u201cThe LLM is never the security boundary. Deterministic code is.\u201d",
  },
  {
    name: "Auditable",
    line: "The append-only, point-in-time history library extracted from Investrlot, now at version 2.0. A write takes about 23 nanoseconds, down from 44, measured with BenchmarkDotNet.",
    proof: "36 commits · v2.0",
  },
  {
    name: "Market-data loaders",
    line: "A family of loaders for reference and market data, each built from a shared written specification addressed to an autonomous agent. Download what’s upstream, land it verbatim, let downstream interpret it. Runs as scheduled Fargate tasks.",
    proof: "One spec, several loaders · idempotent upserts · Postgres 17/18",
  },
  {
    name: "hagrid",
    line: "A lightweight data-grid engine compatible with AG Grid column definitions, with a Blazor wrapper, published as an npm package.",
    proof: "23 commits · GitHub Packages",
  },
];

export default function Work() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="kicker">Flagship work · Architected and built as CTO of Dangan Technology</p>
          <h1 className="page-head__title">
            Prime brokerage, rebuilt <em>from the ledger up.</em>
          </h1>
          <p className="page-head__dek">
            I designed this platform and wrote essentially all of its code, with Claude Code as my engineering
            partner. It belongs to Dangan Technology, where I have been CTO since February 2026, and ARX Prime
            Brokerage, where I consult and sit on the advisory board, is the first firm to run on it. What follows is
            my part: the architecture, the calls and the build.
          </p>
          <nav className="jumpnav" aria-label="On this page">
            <ul>
              <li><a href="#investrlot">Investrlot</a></li>
              <li><a href="#arc">The ARC</a></li>
              <li><a href="#frontier">Frontier</a></li>
              <li><a href="#supporting">Supporting systems</a></li>
              <li><a href="#infrastructure">Infrastructure</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <section className="night night--compact" aria-labelledby="architecture-title">
        <div className="wrap">
          <SectionHead kicker="The architecture, in one line" title="One ledger. Code computes. Agents explain. A person confirms. An auditor verifies." id="architecture-title" />
          <Doctrine tone="night" />
        </div>
      </section>

      <CaseFile
        id="investrlot"
        n="01"
        kind="Portfolio accounting and prime brokerage"
        name="Investrlot"
        tagline="Prime-Brokerage-in-a-Box: the complete prime brokerage solution, front to back."
        proof={[
          ["2,530", "Commits on main"],
          ["~25,800", "Automated test cases"],
          ["70", ".NET projects"],
          ["~0.7M", "Lines of hand-maintained C#"],
          ["20", "GitHub Actions workflows"],
          ["60+", "Client report types"],
        ]}
        period="Built 26 May to 14 Dec 2026. Peak month: 577 commits, September."
      >
        <p className="lead">
          A multi-tier investment-accounting and portfolio-management platform for hedge funds, family offices and
          registered investment advisors. Lightning-fast, fully featured, and auditable down to the lot.
        </p>
        <p>
          At its core is a gRPC accounting engine on .NET and PostgreSQL with a &ldquo;time-travel&rdquo; history model.
          Any figure can be asked for as it stood on a given date, or as it was <em>known</em> on a given date, with the
          full trail of how it got there. That is the difference between a reporting system and a system of record.
        </p>
        <h3>What it does</h3>
        <ul className="checklist">
          <li>Lot-level tax accounting: FIFO, LIFO, specific lot and wash sales.</li>
          <li>Multi-currency books, accrued income and corporate actions.</li>
          <li>Option expiry and assignment, margin and rebalancing.</li>
          <li>GIPS-aware performance measurement.</li>
          <li>More than 60 client reports in PDF and Excel, delivered overnight by SFTP to fund administrators.</li>
          <li>
            An operations app, a client portal in fifteen designs (each in light and dark), and a Flutter app on iOS
            and Android.
          </li>
        </ul>
        <h3>How it stays right</h3>
        <ul className="checklist">
          <li>Book-scoped multi-tenancy enforced at the data layer, not by convention.</li>
          <li>Append-only history: event records are never hard-deleted.</li>
          <li>Every accounting error is filed with the independent Auditor, and only the Auditor can close it.</li>
          <li>
            Custodian simulators deliberately inject divergences, to prove that nightly reconciliation catches them.
          </li>
          <li>Nightly pricing, reports and reconciliation run on a data-driven orchestration engine, behind pricing gates.</li>
          <li>
            A natural-language &ldquo;AI Query&rdquo; agent in the portal, scoped server-side to the user&rsquo;s own
            books and guarded against prompt injection.
          </li>
        </ul>
        <h3>Where it runs</h3>
        <p>
          AWS ECS, RDS for PostgreSQL and Redis caching, provisioned by about 72 CloudFormation templates, with
          sandbox, UAT, staging and production pipelines behind a merge queue. A cloud-neutral seam between AWS and
          Azure is enforced by tests, so the platform stays portable. Sign-in runs on Microsoft Entra External ID.
        </p>
        <PullQuote cite="Design rule, Investrlot">
          Every number a client sees comes from one set of books, reconciled every day.
        </PullQuote>
      </CaseFile>

      <CaseFile
        id="arc"
        n="02"
        kind="Relationship intelligence"
        name="The ARC"
        tagline="CRM. Knowledge. Wisdom. Explicitly not a CRM: relationship intelligence for a prime brokerage."
        proof={[
          ["365", "Commits"],
          ["~126K", "Lines of C#"],
          ["~45K", "Lines of Dart"],
          ["952", "Server-side tests"],
          ["10", "CI/CD workflows"],
          ["21", "Parallel agent worktrees"],
        ]}
        period="Built 30 Mar to 18 Dec 2026. In daily use for relationship work."
      >
        <p className="lead">
          Relationship knowledge usually lives in people&rsquo;s heads and dies in their inboxes. The ARC captures it
          in seconds and turns it into facts the whole firm can trust.
        </p>
        <h3>Gather, then harvest</h3>
        <p>
          A rep captures a raw note, a voice memo or a meeting from a tablet or phone. The ARC transcribes it, then
          Claude extracts structured facts: people, firms, commitments. Every fact carries a confidence score and a link
          to the source it came from. An append-only store of raw &ldquo;thoughts&rdquo; feeds a versioned store of
          facts, so nothing is lost and every change can be traced.
        </p>
        <h3>Agents that propose, people who decide</h3>
        <ul className="checklist">
          <li>The Harvest agent answers questions about clients and relationships, citing its sources.</li>
          <li>
            The Gather agent proposes CRM updates, emails and Outlook meetings through Microsoft Graph. The rep
            approves every proposal.
          </li>
          <li>Entra sign-in, role-based access, classification ceilings and audited privileged reads.</li>
        </ul>
        <h3>Under the hood</h3>
        <p>
          A .NET gRPC server on AWS ECS takes streamed audio from a Flutter app; speech is transcribed with Whisper or
          AWS Transcribe, facts are extracted with Claude on Amazon Bedrock, and embeddings come from Titan. A
          post-deploy handshake smoke test gates every release.
        </p>
        <PullQuote cite="Design doctrine, The ARC">AI extracts and suggests. It never decides.</PullQuote>
      </CaseFile>

      <CaseFile
        id="frontier"
        n="03"
        kind="Portfolio risk and optimisation"
        name="Frontier"
        tagline="See where a portfolio stands against its efficient frontier."
        proof={[
          ["51", "Commits in one week"],
          ["17", "Projects"],
          ["~50K", "Lines of C#"],
          ["272", "Tests, plus a golden set"],
        ]}
        period="Foundation built 27 Nov to 3 Dec 2026, tested against real PostgreSQL."
      >
        <p className="lead">
          Frontier is the risk platform: long-only efficient frontiers, with a clear call-out of how far a portfolio
          sits from its frontier.
        </p>
        <p>
          Risk numbers are only as good as the reference data beneath them, so Frontier is being built foundation
          first. The first layer is in place: a vendor-neutral security and issuer master, and a pure total-return
          engine (no clock, no I/O) that feeds Investrlot over gRPC.
        </p>
        <h3>Identity on evidence, never on assumption</h3>
        <ul className="checklist">
          <li>
            Securities are matched on proven identifiers only: share-class FIGI, then composite FIGI, then ISIN and
            CUSIP with their check digits verified.
          </li>
          <li>Ambiguous matches go to a human review queue rather than being guessed.</li>
          <li>Each data vendor is ranked per field, by explicit policy.</li>
          <li>Every field is a hash-chained, append-only history.</li>
        </ul>
        <PullQuote cite="Frontier matching rules">A ticker is never evidence.</PullQuote>
      </CaseFile>

      <section className="section section--rule" id="supporting" aria-labelledby="supporting-title">
        <div className="wrap">
          <SectionHead num="04" kicker="Supporting systems" title="The parts nobody sees, built to the same standard." id="supporting-title">
            <p>
              A platform is more than its flagship products. These are the pieces underneath: verification, voice,
              security and data, each its own repository with its own tests.
            </p>
          </SectionHead>
          <div className="systems">
            {SUPPORTING.map((s) => (
              <article key={s.name} className="system">
                <h3 className="system__name">{s.name}</h3>
                <p className="system__line">{s.line}</p>
                {s.rule && <p className="system__rule">{s.rule}</p>}
                <p className="evidence">{s.proof}</p>
              </article>
            ))}
          </div>
          <div className="aggregate">
            <p className="aggregate__item">
              <span className="aggregate__n"><StatValue value="~3,600" /></span> commits across 14 platform repositories in 2026
            </p>
            <p className="aggregate__item">
              <span className="aggregate__n"><StatValue value="~29,000" /></span> automated test cases
            </p>
            <p className="aggregate__item">
              <span className="aggregate__n">1</span> human author
            </p>
          </div>
        </div>
      </section>

      <section className="section section--paper2" id="infrastructure" aria-labelledby="infra-title">
        <div className="wrap">
          <SectionHead num="05" kicker="Infrastructure" title="In production on AWS and Azure, defined as code." id="infra-title">
            <p>
              I run my own production estate: provisioned, secured and monitored. Counts below are from
              read-only inventories taken in December 2026; identifiers are deliberately left out.
            </p>
          </SectionHead>
          <div className="estate">
            <table className="estate__table">
              <caption>Amazon Web Services</caption>
              <tbody>
                {aws.map((r) => (
                  <tr key={r.service}>
                    <th scope="row">{r.service}</th>
                    <td>{r.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <table className="estate__table">
              <caption>Microsoft Azure</caption>
              <tbody>
                {azure.map((r) => (
                  <tr key={r.service}>
                    <th scope="row">{r.service}</th>
                    <td>{r.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="estate__iac">
            <strong>Infrastructure as code:</strong> CloudFormation in nine repositories, Bicep in four, Terraform and
            Kubernetes in two, Helm and Dapr in one. GitHub Actions in sixteen, Docker in about eighteen, and mobile
            pipelines to the App Store and Google Play.
          </p>

          <div className="tools">
            <div className="tools__intro">
              <h3 className="tools__title">The tools I actually use</h3>
              <p>
                Not a skills chart. This is how many of my {toolsRepoCount} active repositories, the ones with commits in
                the last year, use each technology.
              </p>
              <Link to="/ai" className="textlink">
                How Claude Code fits in <Arrow />
              </Link>
            </div>
            <BarTable
              caption={`Technologies by number of active repositories (of ${toolsRepoCount})`}
              columns={["Technology", "Repositories"]}
              rows={toolsInUse.map((t) => ({ name: t.name, value: t.repos, max: toolsRepoCount, display: String(t.repos) }))}
            />
          </div>
        </div>
      </section>
    </>
  );
}
