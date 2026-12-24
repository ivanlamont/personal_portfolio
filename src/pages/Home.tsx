import { Link } from "react-router";
import { Arrow, Picture, PullQuote, SectionHead, Stat } from "../components/Editorial";
import { ContributionCalendar } from "../components/Charts";
import Doctrine from "../components/Doctrine";
import SwarmDiagram from "../components/SwarmDiagram";
import { github, headlineFigures, inWords, tenure, yearsInFinance } from "../content/facts";
import { images } from "../content/images.gen";
import { person } from "../site";

const ROLES = [
  {
    k: "The executive",
    t: "Accountable for the numbers.",
    d: `${yearsInFinance(true)} inside financial services, more than ${inWords(tenure.executive)} of them at executive level: insurance, then trade execution and order management, then prime brokerage. I have been a CTO twice, run an angel-funded build team, moved an entire client base onto a new accounting platform, and answered for systems that must be right before the market opens.`,
  },
  {
    k: "The forward-deployed engineer",
    t: "I go where the problem is.",
    d: "I sit with the people who have the problem and ship the fix myself. At BTIG I watched account executives stay late every options-expiration Friday, so I built them a system. It is still in production and hasn’t had an issue since it went live.",
  },
  {
    k: "The solutions-finder",
    t: "\u201cIt can’t be done\u201d is a starting position.",
    d: "A world-first GPS tour car, built before smartphones existed, that TIME listed among the coolest inventions of 2004. A complete prime-brokerage platform, built in seven months. When the path isn’t obvious, I find one.",
  },
  {
    k: "The frontier AI builder",
    t: "Claude is my engineering partner.",
    d: "I build production systems with Claude Code and the Anthropic API, with OpenAI Codex and Cursor alongside them in the toolkit: groups of agents that check each other’s work, AI inside regulated financial products, and the deterministic guardrails that keep it honest.",
  },
];

const FLAGSHIPS = [
  {
    id: "investrlot",
    n: "01",
    name: "Investrlot",
    what: "Prime-brokerage-in-a-box",
    line: "Portfolio accounting, reporting and client experience for hedge funds, family offices and advisors, front to back.",
    proof: ["2,530 commits on main", "~25,800 automated tests", "70 .NET projects"],
  },
  {
    id: "arc",
    n: "02",
    name: "The ARC",
    what: "Relationship intelligence",
    line: "Notes, voice and meetings in; cited, structured facts out. Agents propose, and a person approves every action.",
    proof: ["365 commits", "952 server-side tests", "iOS and Android apps"],
  },
  {
    id: "frontier",
    n: "03",
    name: "Frontier",
    what: "Portfolio risk",
    line: "See where a portfolio stands against its efficient frontier, built on reference data where a ticker is never evidence.",
    proof: ["51 commits in one week", "~50K lines of C#", "272 tests and a golden set"],
  },
];

const CAREER = [
  { when: "Early 1990s", what: "MA, Trinity College Dublin (Computer Science); first financial-services roles in Dublin" },
  { when: "Late 1990s", what: "First trade management system, BancBoston Robertson Stevens, San Francisco" },
  { when: "2004", what: "CTO, GoCar: a world-first GPS tour system, two US patents, a team of twelve" },
  { when: "2007\u20132023", what: "Director at BTIG: prime brokerage development, then data warehousing" },
  { when: "2024\u20132026", what: "Vice President, Investment Strategy, Jordan Park Group" },
  { when: "2026", what: "CTO, Dangan Technology; consultant and advisory board member, ARX Prime Brokerage" },
];

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <p className="kicker">
              Independent CTO <span aria-hidden="true">·</span> Technical leader <span aria-hidden="true">·</span> Advisor
            </p>
            <h1 id="hero-title" className="hero__title">
              Executive judgment.
              <br />
              <em>Engineer&rsquo;s hands.</em>
            </h1>
            <p className="hero__dek">
              I&rsquo;m Ivan Lamont. For {yearsInFinance()} I have designed and built the systems behind prime
              brokerage, trading and portfolio management, and for more than {inWords(tenure.executive)} I have led at
              executive level. Firms bring me in to own the hard technical calls: today I am CTO of Dangan Technology,
              where in 2026 I designed and built the entire platform myself, with Claude as my engineering partner.
            </p>
            <div className="hero__actions">
              <Link to="/work" className="button">
                See the platform <Arrow />
              </Link>
              <Link to="/ai" className="textlink">
                How I build with Claude <Arrow />
              </Link>
            </div>
          </div>
          <figure className="hero__figure">
            <Picture
              image={images.portrait}
              alt="Ivan Lamont, in a dark pinstripe jacket and open-collared white shirt, smiling slightly."
              sizes="(min-width: 900px) 34vw, 80vw"
              priority
              className="hero__img"
            />
            <figcaption className="hero__caption">
              <span>{person.location}</span>
              <span>Dublin to San Francisco</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="ledger" aria-labelledby="ledger-title">
        <div className="wrap">
          <div className="ledger__head">
            <h2 id="ledger-title" className="ledger__title">
              The record
            </h2>
            <p className="ledger__note">Every figure here is counted, not estimated: the source sits beneath it.</p>
          </div>
          <div className="ledger__grid">
            {headlineFigures.map((f) => (
              <Stat key={f.value} figure={f} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="roles-title">
        <div className="wrap">
          <SectionHead num="01" kicker="The short version" title="Four jobs, one person." id="roles-title">
            <p>
              Most leaders are either the person who decides or the person who builds. The work I&rsquo;m proudest of
              came from being both, in the same week, on the same problem.
            </p>
          </SectionHead>
          <div className="roles">
            {ROLES.map((r) => (
              <article key={r.k} className="role">
                <p className="role__k">{r.k}</p>
                <h3 className="role__t">{r.t}</h3>
                <p className="role__d">{r.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="flagship-title">
        <div className="wrap">
          <SectionHead num="02" kicker="Flagship work" title="I designed every layer and wrote the code. A prime broker runs on it." id="flagship-title">
            <p>
              A complete platform for prime brokerage and investment management, from the ledger to the client&rsquo;s
              phone. It belongs to Dangan Technology, where I am CTO; ARX Prime Brokerage, where I consult and sit on
              the advisory board, is its first customer. The architecture, the calls and essentially all of the code
              are mine.
            </p>
          </SectionHead>
          <ol className="flagships">
            {FLAGSHIPS.map((f) => (
              <li key={f.id} className="flagship">
                <Link to={`/work#${f.id}`} className="flagship__link">
                  <p className="flagship__n">{f.n}</p>
                  <p className="flagship__what">{f.what}</p>
                  <h3 className="flagship__name">{f.name}</h3>
                  <p className="flagship__line">{f.line}</p>
                  <ul className="flagship__proof">
                    {f.proof.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <span className="flagship__more">
                    Read the case <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="night" aria-labelledby="visible-title">
        <div className="wrap">
          <SectionHead num="03" kicker="The work, visible" title={<>{github.total.toLocaleString("en-US")} contributions. Active on {github.activeDays} of {github.days} days.</>} id="visible-title">
            <p>
              This is my public GitHub graph for the last twelve months. {github.privateShare}% of it is private
              company work, so you can see the cadence but not the code. Before 2024, my work lived on employers&rsquo;
              systems; this is the first year the whole build has happened in one place.
            </p>
          </SectionHead>
          <ContributionCalendar />
          <div className="night__foot">
            <Link to="/ai" className="textlink textlink--night">
              How one engineer ships at this pace <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="doctrine-title">
        <div className="wrap">
          <SectionHead num="04" kicker="How I build" title="Code computes. Agents explain. People decide." id="doctrine-title">
            <p>
              In finance, an AI that is confidently wrong is worse than no AI at all. My platforms follow the same
              five-part discipline, and it is what makes agents safe to put near a client&rsquo;s books.
            </p>
          </SectionHead>
          <Doctrine />
          <section className="swarm-teaser" aria-labelledby="swarm-teaser-title">
            <div className="swarm-teaser__head">
              <h3 id="swarm-teaser-title" className="swarm-teaser__title">
                Agents work in groups. <em>One checks the others.</em>
              </h3>
              <div>
                <p className="swarm-teaser__dek">
                  When a client says &ldquo;buy five hundred&rdquo; on the phone, a misheard word is a wrong trade. So I
                  never let one agent hear it, interpret it and act on it. One agent interprets; a separate monitoring
                  agent confirms, against the transcript, that the client really said it; then deterministic code
                  reads it back and executes. It is the technique that sets my AI work apart.
                </p>
                <Link to="/ai#agent-groups" className="textlink">
                  How the agent group works <Arrow />
                </Link>
              </div>
            </div>
            <SwarmDiagram />
          </section>
          <PullQuote cite="Design rule, AgentKit agent-security framework">
            The LLM is never the security boundary. Deterministic code is.
          </PullQuote>
        </div>
      </section>

      <section className="section section--paper2" aria-labelledby="career-title">
        <div className="wrap split">
          <div>
            <SectionHead num="05" kicker="Career" title={<>{yearsInFinance(true)} in markets. More than {inWords(tenure.executive)} as an executive.</>} id="career-title" />
            <Link to="/career" className="textlink">
              The full record <Arrow />
            </Link>
          </div>
          <ol className="minitimeline">
            {CAREER.map((c) => (
              <li key={c.when}>
                <span className="minitimeline__when">{c.when}</span>
                <span className="minitimeline__what">{c.what}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="closing" aria-labelledby="closing-title">
        <div className="wrap closing__grid">
          <div>
            <h2 id="closing-title" className="closing__title">
              If it&rsquo;s hard, and it has to be right, let&rsquo;s talk.
            </h2>
            <p className="closing__dek">
              Engage me as CTO, technical advisor or hands-on builder: a platform to build, a system to rescue, or a
              decision about AI that your board is waiting on. Messages come straight to me.
            </p>
            <div className="hero__actions">
              <Link to="/contact" className="button">
                Start a conversation <Arrow />
              </Link>
              <a className="textlink" href={`mailto:${person.email}`}>
                {person.email}
              </a>
            </div>
          </div>
          <Picture
            image={images.skylineSmile}
            alt="Ivan Lamont smiling in a high-rise office, with San Francisco’s Financial District and the Bay behind him."
            sizes="(min-width: 900px) 40vw, 100vw"
            className="closing__img"
          />
        </div>
      </section>
    </>
  );
}
