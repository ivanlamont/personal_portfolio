import { Link } from "react-router";
import { Arrow } from "../components/Editorial";

export default function NotFound() {
  return (
    <section className="page-head page-head--short">
      <div className="wrap">
        <p className="kicker">Error 404</p>
        <h1 className="page-head__title">That page isn&rsquo;t on the record.</h1>
        <p className="page-head__dek">The site was rebuilt in December 2026 and some old addresses have moved.</p>
        <Link to="/" className="button">
          Back to the front page <Arrow />
        </Link>
      </div>
    </section>
  );
}
