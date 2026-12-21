import { useEffect, useId, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { pages, person } from "../site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const menuId = useId();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="masthead" data-open={open || undefined}>
      <div className="masthead__inner">
        <Link to="/" className="wordmark" aria-label={`${person.name}, home`}>
          <span className="wordmark__name">Ivan J. Lamont</span>
          <span className="wordmark__role" aria-hidden="true">
            CTO &amp; engineer
          </span>
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu-button__bars" aria-hidden="true" />
          <span>{open ? "Close" : "Menu"}</span>
        </button>
        <nav id={menuId} className="site-nav" aria-label="Main">
          <ul>
            {pages
              .filter((p) => p.nav)
              .map((p) => (
                <li key={p.path}>
                  <NavLink to={p.path} className={p.path === "/contact" ? "site-nav__cta" : undefined}>
                    {p.nav}
                  </NavLink>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
