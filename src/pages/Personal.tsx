import { Link } from "react-router";
import { Arrow, Picture } from "../components/Editorial";
import { images } from "../content/images.gen";
import { person } from "../site";

export default function Personal() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="kicker">Off the clock</p>
          <h1 className="page-head__title">
            Pilot, chess player, <em>guitar builder.</em>
          </h1>
          <p className="page-head__dek">
            The short list of things I do when I&rsquo;m not building software. Each of them, it turns out, is good
            training for building software.
          </p>
        </div>
      </header>

      <section className="section" aria-label="Interests">
        <div className="wrap pastimes">
          <article className="pastime pastime--wide">
            <div className="pastime__text">
              <p className="pastime__k">Aviation</p>
              <h2 className="pastime__t">The boy who wanted to fly.</h2>
              <p>
                Growing up in Ireland, I always wanted to be a pilot. Aer Lingus were never hiring, so I followed my
                other passion, programming, instead. Years later in California I learned to fly out of Oakland, and
                soloed from runway 27R. (It has since been renumbered 28R. I feel like they took it away from me.)
              </p>
              <p>
                Today I hold an FAA commercial pilot certificate with an instrument rating, and I plan to become a
                flight instructor before the decade is out. Flying is a lot like running production systems:
                checklists, situational awareness, and calm decisions when something unexpected happens.
              </p>
              <p className="pastime__links">
                <a className="textlink" href="https://www.youtube.com/watch?v=napcu2KH5EU" rel="noopener" target="_blank">
                  Landing a Cessna 172 at Petaluma <Arrow />
                </a>
                <a className="textlink" href="https://www.youtube.com/watch?v=0SvEWnMtX-A" rel="noopener" target="_blank">
                  A flight review into Oakland <Arrow />
                </a>
              </p>
            </div>
            <aside className="pastime__aside" aria-label="Aviation, in numbers">
              <p className="pastime__fact">
                <span>Certificate</span> Commercial, Instrument (Airplane)
              </p>
              <p className="pastime__fact">
                <span>First solo</span> Oakland, runway 27R
              </p>
              <p className="pastime__fact">
                <span>Day job crossover</span> <Link to="/ai">AI air traffic control</Link>
              </p>
            </aside>
          </article>

          <article className="pastime">
            <Picture
              image={images.chess}
              alt="Ivan Lamont in a NASA t-shirt, arms folded, studying a chess position."
              sizes="(min-width: 900px) 40vw, 100vw"
              className="pastime__img"
            />
            <p className="pastime__k">Chess</p>
            <h2 className="pastime__t">A d4 player.</h2>
            <p>
              I&rsquo;ve held a 1900 rating and play every day. &ldquo;None of this king&rsquo;s-pawn complications for
              me.&rdquo; The Meran, the Anti-Meran and the Moscow are home territory.
            </p>
            <p>
              <a className="textlink" href={person.chess} rel="noopener" target="_blank">
                Challenge me on Chess.com <Arrow />
              </a>
            </p>
          </article>

          <article className="pastime">
            <Picture
              image={images.band}
              alt="Ring Zero playing live on stage beneath a Guinness Fleadh banner."
              sizes="(min-width: 900px) 40vw, 100vw"
              className="pastime__img"
            />
            <p className="pastime__k">Guitars</p>
            <h2 className="pastime__t">Built, then played loud.</h2>
            <p>
              I&rsquo;ve built several electric guitars, and I&rsquo;m now making three mahogany replicas of the 1976
              Gibson Explorer, one for each of my sons. For a number of years I was lead singer and lead guitarist of
              Ring Zero. It&rsquo;s hard to beat the thrill of playing guitar at full volume for a crowd.
            </p>
          </article>

          <article className="pastime pastime--note">
            <p className="pastime__k">The pitch</p>
            <h2 className="pastime__t">Referee, and Manchester United.</h2>
            <p>
              I&rsquo;ve been a licensed US Soccer referee since 2019: an excellent way to keep fit, and good practice
              at making a call and standing by it. I&rsquo;ve been to Old Trafford several times, and I still miss Sir
              Alex. One of my sons is, sadly, a Chelsea fan.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
