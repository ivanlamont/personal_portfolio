import { Link } from "react-router";
import { pages, person } from "../site";

export default function Footer() {
  return (
    <footer className="colophon">
      <div className="colophon__inner">
        <div className="colophon__sign">
          <p className="colophon__name">Ivan J. Lamont</p>
          <p className="colophon__line">
            CTO, Dangan Technology. Advisory Board, ARX Prime Brokerage. {person.location}.
          </p>
        </div>
        <nav aria-label="Footer" className="colophon__nav">
          <ul>
            {pages.map((p) => (
              <li key={p.path}>
                <Link to={p.path}>{p.nav ?? "Home"}</Link>
              </li>
            ))}
          </ul>
          <ul>
            <li>
              <a href={`mailto:${person.email}`}>Email</a>
            </li>
            <li>
              <a href={person.linkedin} rel="me noopener" target="_blank">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={person.github} rel="me noopener" target="_blank">
                GitHub
              </a>
            </li>
          </ul>
        </nav>
        <p className="colophon__small">
          Written and built by Ivan with Claude Code. React and TypeScript, prerendered to static HTML. Every figure
          on this site comes from a repository history, an API or a public record.
          <span className="colophon__copy"> &copy; 2026 Ivan J. Lamont.</span>
        </p>
      </div>
    </footer>
  );
}
