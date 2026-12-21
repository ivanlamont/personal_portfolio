import ContactForm from "../components/ContactForm";
import { Picture } from "../components/Editorial";
import { images } from "../content/images.gen";
import { person } from "../site";

export default function Contact() {
  return (
    <>
      <header className="page-head page-head--contact">
        <div className="wrap">
          <p className="kicker">Contact</p>
          <h1 className="page-head__title">
            Bring me the <em>hard problem.</em>
          </h1>
          <p className="page-head__dek">
            Firms engage me directly, as an independent CTO, technical advisor or hands-on builder: for a platform that
            has to be built, a system that has to be rescued, or a decision about AI that can&rsquo;t wait. Tell me
            what you&rsquo;re facing. Messages come straight to me.
          </p>
        </div>
      </header>

      <section className="section contact" aria-label="Get in touch">
        <div className="wrap contact__grid">
          <ContactForm />
          <aside className="contact__aside" aria-label="Other ways to reach me">
            <Picture
              image={images.corridor}
              alt="Ivan Lamont in a dark jacket and striped shirt in a glass-walled office corridor."
              sizes="(min-width: 960px) 30vw, 100vw"
              className="contact__img"
            />
            <dl className="contact__list">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${person.email}`}>{person.email}</a>
                </dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd>
                  <a href={person.linkedin} rel="me noopener" target="_blank">
                    in/ivan-lamont
                  </a>
                </dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a href={person.github} rel="me noopener" target="_blank">
                    ivanlamont
                  </a>
                </dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{person.location}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
