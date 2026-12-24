import type { ReactNode } from "react";
import { Link } from "react-router";
import { Arrow, Picture, PullQuote, SectionHead } from "../components/Editorial";
import { images } from "../content/images.gen";
import { inWords, tenure, yearsInFinance } from "../content/facts";

type Entry = { when: string; org: string; role: string; body: ReactNode; tags?: string[] };

const ENTRIES: Entry[] = [
  {
    when: "Feb 2026 to now",
    org: "Dangan Technology",
    role: "Chief Technology Officer",
    body: (
      <>
        I am the architect and principal engineer of the whole platform: Investrlot, The ARC, Frontier and the
        systems beneath them. Around 3,600 commits across fourteen repositories in 2026, with Claude Code as
        engineering partner. Alongside the CTO role, I am a consultant to, and a member of the advisory board of, ARX
        Prime Brokerage, the platform&rsquo;s first customer. <Link to="/work">The platform in detail</Link>.
      </>
    ),
    tags: [".NET 10/11", "PostgreSQL", "AWS", "Azure", "Claude", "Codex", "Cursor"],
  },
  {
    when: "Dec 2025 to 2026",
    org: "AI call-centre replacement",
    role: "Builder, for a direct-to-consumer e-commerce brand",
    body: "A production voice agent on Twilio and ElevenLabs that answers the phone, takes orders and payments, and doubles as the chatbot on the brand’s online stores. It replaced the call centre in full.",
    tags: ["Voice AI", "AWS Fargate"],
  },
  {
    when: "2024 to Feb 2026",
    org: "Jordan Park Group",
    role: "Vice President, Investment Strategy",
    body: "Owned data pipelines, models and PostgreSQL data governance for a registered investment advisor’s investment-management platform.",
    tags: ["Data", "Python", "PostgreSQL"],
  },
  {
    when: "Mar 2007 to Mar 2023",
    org: "BTIG",
    role: "Director: prime brokerage development, then data warehousing",
    body: (
      <>
        Sixteen years at a San Francisco broker-dealer. I moved the entire customer base onto Advent Geneva, onboarded
        two new custodians, and led the firm-wide rollout of a new market-data vendor. I built the Portfolio Rebalance
        application, which sends orders to the trading desk over FIX and became a large driver of order generation; a
        real-time P&amp;L Excel add-in for external clients; margin and buying-power integration; and the end-of-day
        trade blotter. From 2020 I led the data-warehousing team, building a PostgreSQL warehouse with change-data
        replication and high-availability failover.
      </>
    ),
    tags: ["Prime brokerage", "FIX", "C#", "SQL Server", "PostgreSQL", "Azure"],
  },
  {
    when: "Until Mar 2007",
    org: "Advent Software",
    role: "The Geneva platform",
    body: "Built the first Windows user interface for Geneva, Advent’s portfolio accounting platform.",
    tags: ["Portfolio accounting", "C#"],
  },
  {
    when: "2004",
    org: "GoCar",
    role: "Chief Technology Officer",
    body: (
      <>
        My first executive role. GoCar came to me with an idea: connect GPS signals to an MP3 player. As CTO, before
        smartphones existed, I conceived, designed, built and patented a world-first in-car GPS tour system, then grew it from a proof of concept into a team of
        twelve on a $3.6mm angel-funded budget: &ldquo;ideas on a board, to revenue-generating real world systems, in a
        few short months.&rdquo; TIME listed GoCar among the coolest inventions of 2004. I came back as advisor in
        2020 to 2022 and rebuilt the entire platform on Azure, Blazor, gRPC and Flutter.
      </>
    ),
    tags: ["US 7,652,594", "US 8,072,353", "TIME, 2004"],
  },
  {
    when: "Early 2000s",
    org: "Conifer Securities",
    role: "Led the trading-platform build",
    body: "Led the effort to build a bigger, more capable system: execution, order management, portfolio allocation, commissions and risk. My first encounter with FIX. I started using C# the day version 1.0 was released, and haven’t stopped.",
    tags: ["OMS / EMS", "FIX", "C++", "C#"],
  },
  {
    when: "Late 1990s",
    org: "BancBoston Robertson Stevens",
    role: "Trade management systems, San Francisco",
    body: (
      <>
        My first trade management system: C++, three-tier and fault-tolerant, with touchscreen interfaces on every
        trading desk. &ldquo;By today&rsquo;s standards, it was pretty primitive&hellip; But, it worked.&rdquo;
      </>
    ),
    tags: ["Equities", "C++"],
  },
  {
    when: "Early 1990s",
    org: "Dublin",
    role: "MA, Trinity College Dublin; then financial services",
    body: "Computer science at Trinity, when it was a small niche: there were thirty in my class. I considered a PhD, but there were too many good jobs on offer. My career started in insurance, then trade execution and order management, and then prime brokerage.",
    tags: ["Trinity College Dublin"],
  },
];

const PRINCIPLES = [
  {
    t: "Security first",
    q: "Don’t try to add security into a system later. Always build it first, and then put the system inside it.",
  },
  { t: "Tests now", q: "Plans to write tests later, remain just that: plans." },
  { t: "Normalise", q: "Third Normal Form is the minimum, for me." },
];

export default function Career() {
  return (
    <>
      <header className="page-head page-head--image">
        <div className="wrap">
          <p className="kicker">Career</p>
          <h1 className="page-head__title">
            {yearsInFinance(true)} in the <em>machinery of markets.</em>
          </h1>
          <p className="page-head__dek">
            Equities, options, fixed income, futures, FX, ETFs, ADRs and mutual funds. Execution, order management,
            prime brokerage, portfolio accounting and risk. I have built the systems at every layer, and for more than{" "}
            {inWords(tenure.executive)} years I have led as an executive: CTO of GoCar in 2004, sixteen years a Director
            at BTIG, Vice President at Jordan Park, and now CTO of Dangan Technology.
          </p>
        </div>
        <figure className="band">
          <Picture
            image={images.skyline}
            alt="Ivan Lamont in a dark jacket, looking at the camera, with the Transamerica Pyramid and San Francisco’s Financial District behind him at dusk."
            sizes="100vw"
            priority
            className="band__img"
          />
        </figure>
      </header>

      <section className="section" aria-labelledby="record-title">
        <div className="wrap">
          <SectionHead num="01" kicker="The record" title="Where I’ve been, and what I built there." id="record-title" />
          <ol className="timeline">
            {ENTRIES.map((e) => (
              <li key={e.org + e.when} className="timeline__item">
                <p className="timeline__when">{e.when}</p>
                <div className="timeline__main">
                  <h3 className="timeline__org">{e.org}</h3>
                  <p className="timeline__role">{e.role}</p>
                  <p className="timeline__body">{e.body}</p>
                  {e.tags && (
                    <ul className="timeline__tags" aria-label="Keywords">
                      {e.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                  {e.org === "GoCar" && (
                    <figure className="timeline__figure">
                      <Picture
                        image={images.gocar}
                        alt="Yellow three-wheeled GoCars driving down the switchbacks of Lombard Street in San Francisco."
                        sizes="(min-width: 900px) 420px, 100vw"
                      />
                      <figcaption>GoCars on Lombard Street, San Francisco.</figcaption>
                    </figure>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <p className="evidence timeline__note">
            Before all of it: UCSD Pascal on an Apple IIe, and 6502 assembler on a BBC Micro at school.
          </p>
        </div>
      </section>

      <section className="night" aria-labelledby="friday-title">
        <div className="wrap split">
          <SectionHead num="02" kicker="A forward-deployed story" title="Expiration Friday." id="friday-title" />
          <div className="story">
            <p>
              Every options-expiration Friday, the options account executives stayed late working through exercises
              and assignments by hand. Nobody had asked me to fix it. I saw it happening, and built
              them a tool on my own initiative.
            </p>
            <p>
              It started as a C# desktop application. Later I moved it to .NET on the web and added overnight
              processing of CBOE assignment notices. It became one of the main workflow tools for the options account executives.
            </p>
            <p className="story__kicker">
              It is still in production, and hasn&rsquo;t had an issue since it first went live.
            </p>
            <p className="story__moral">
              That is what I mean by forward-deployed: be in the room, notice the pain, and ship the fix yourself.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="lead-title">
        <div className="wrap split">
          <SectionHead num="03" kicker="How I lead" title="From the front, with respect for every cat in the room." id="lead-title" />
          <div className="prose">
            <p className="lead">
              Managing developers has been compared, unfavourably, to herding cats. As a cat myself, I know how to get
              the best out of my fellow felines.
            </p>
            <p>
              Every cat is different, every cat deserves respect, and every cat has something incredible to offer. I
              lead from the front: collaborative code reviews, encouraging new ideas, and making sure a team has a
              healthy cross-section of skills. My pillars are collaboration, equality (not a buzzword but
              a guiding principle), and mentorship with continuous learning.
            </p>
            <p>
              Today I keep teams deliberately small, and the question I ask about every job is a new one:{" "}
              <em>why must this be done by a human?</em> The answer decides what an agent does, what code does, and
              where a person must stay in charge.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--paper2" aria-labelledby="principles-title">
        <div className="wrap">
          <SectionHead num="04" kicker="Principles" title="Three rules I don’t negotiate." id="principles-title" />
          <div className="principles">
            {PRINCIPLES.map((p) => (
              <figure key={p.t} className="principle">
                <figcaption className="principle__t">{p.t}</figcaption>
                <blockquote>
                  <p>{p.q}</p>
                </blockquote>
              </figure>
            ))}
          </div>
          <PullQuote cite="On pricing">
            Pricing highly liquid securities such as NYSE-listed equities is a science, but as we get away from
            liquidity, we find pricing becomes more of an art.
          </PullQuote>
        </div>
      </section>

      <section className="section" aria-labelledby="creds-title">
        <div className="wrap">
          <SectionHead num="05" kicker="Credentials and recognition" title="On paper, too." id="creds-title" />
          <ul className="creds">
            <li>
              <span className="creds__year">1990s</span>
              <span className="creds__name">MA, Trinity College Dublin</span>
              <span className="creds__by">Computer Science</span>
            </li>
            <li>
              <span className="creds__year">2004</span>
              <span className="creds__name">TIME, Coolest Inventions of 2004 (GoCar)</span>
              <span className="creds__by">TIME</span>
            </li>
            <li>
              <span className="creds__year">2010</span>
              <span className="creds__name">US Patent 7,652,594</span>
              <span className="creds__by">Location-triggered content delivery</span>
            </li>
            <li>
              <span className="creds__year">2011</span>
              <span className="creds__name">US Patent 8,072,353</span>
              <span className="creds__by">Location-triggered content delivery</span>
            </li>
            <li>
              <span className="creds__year">2023</span>
              <span className="creds__name">Certified TensorFlow Developer</span>
              <span className="creds__by">TensorFlow</span>
            </li>
            <li>
              <span className="creds__year">2023</span>
              <span className="creds__name">AWS Certified Cloud Practitioner</span>
              <span className="creds__by">Amazon Web Services</span>
            </li>
            <li>
              <span className="creds__year">2026</span>
              <span className="creds__name">Microsoft Certified: Azure Developer Associate</span>
              <span className="creds__by">Microsoft</span>
            </li>
            <li>
              <span className="creds__year">FAA</span>
              <span className="creds__name">Commercial Pilot, Instrument Rating (Airplane)</span>
              <span className="creds__by">
                <Link to="/personal">Off the clock</Link>
              </span>
            </li>
          </ul>
          <div className="career-next">
            <Link to="/work" className="button">
              See what I&rsquo;m building now <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
