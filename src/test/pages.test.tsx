import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderAt } from "./render";
import { pages } from "../site";
import { tenure } from "../content/facts";
import { render as renderServer } from "../entry-server";

describe("every page", () => {
  it.each(pages.map((p) => p.path))("%s renders one h1, the masthead and the footer", (path) => {
    renderAt(path);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("navigation", { name: "Main" })).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  it.each(pages.map((p) => p.path))("%s gives every image alt text", (path) => {
    const { container } = renderAt(path);
    container.querySelectorAll("img").forEach((img) => expect(img).toHaveAttribute("alt"));
  });

  it.each(pages.map((p) => p.path))("%s prerenders on the server", (path) => {
    const html = renderServer(path);
    expect(html).toContain("<h1");
    expect(html).toContain("Ivan J. Lamont");
  });
});

describe("home page", () => {
  it("leads with the current role and the positioning line", () => {
    renderAt("/");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Executive judgment.Engineer’s hands.");
    expect(screen.getByText(/Independent CTO/)).toBeInTheDocument();
    expect(screen.getAllByText(/CTO, Dangan Technology|CTO of Dangan Technology/).length).toBeGreaterThan(0);
  });

  it("puts Ivan's own part first in the flagship headline", () => {
    renderAt("/");
    const h = screen.getByRole("heading", { level: 2, name: /^I designed every layer and wrote the code\./ });
    expect(h).toHaveTextContent("A prime broker runs on it.");
  });

  it("states both tenures in the hero, from the single constant", () => {
    const { container } = renderAt("/");
    const dek = container.querySelector(".hero__dek")?.textContent ?? "";
    expect(dek).toMatch(/thirty-five years/);
    expect(dek).toMatch(/more than twenty I have led at executive level/);
    expect(tenure.finance).toBe(35);
  });

  it("teases the agent-group pattern and links to it", () => {
    renderAt("/");
    expect(screen.getByRole("heading", { name: /Agents work in groups/ })).toBeInTheDocument();
    expect(document.querySelector('a[href="/ai#agent-groups"]')).not.toBeNull();
  });

  it("shows the record figures with their sources", () => {
    renderAt("/");
    const ledger = screen.getByRole("region", { name: "The record" });
    expect(within(ledger).getByText("9,400+")).toBeInTheDocument();
    expect(ledger).toHaveTextContent(`${tenure.finance} years`);
    expect(ledger).toHaveTextContent(`${tenure.executive}+ years`);
    expect(ledger).toHaveTextContent("Financial-systems work since the early 1990s in Dublin; in the US since 1994.");
    expect(within(ledger).getAllByText(/Source:/)).toHaveLength(6);
  });

  it("links to all three flagship case studies", () => {
    renderAt("/");
    for (const id of ["investrlot", "arc", "frontier"]) {
      expect(document.querySelector(`a[href="/work#${id}"]`)).not.toBeNull();
    }
  });
});

describe("Claude & AI page", () => {
  it("explains agent groups with an ordered, captioned diagram", () => {
    renderAt("/ai");
    const section = screen.getByRole("region", { name: /Agents work in groups/ });
    const figure = within(section).getByRole("figure", { name: /spoken word to an executed, audited record/ });
    const steps = within(figure).getAllByRole("listitem");
    expect(steps).toHaveLength(6);
    expect(steps[1]).toHaveTextContent("Interpreting agent");
    expect(steps[3]).toHaveTextContent("Monitoring agent");
    expect(steps[4]).toHaveTextContent("Deterministic code");
  });
});

describe("career page", () => {
  it("records GoCar as Ivan's first CTO role, in 2004", () => {
    renderAt("/career");
    const gocar = screen.getByRole("heading", { level: 3, name: "GoCar" }).closest("li")!;
    expect(gocar).toHaveTextContent("2004");
    expect(gocar).toHaveTextContent("Chief Technology Officer");
  });
});

describe("navigation", () => {
  it("marks the current page in the main nav", () => {
    renderAt("/work");
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "Work" })).toHaveAttribute("aria-current", "page");
  });

  it("toggles the mobile menu with an accessible button", async () => {
    renderAt("/");
    const button = screen.getByRole("button", { name: /menu/i });
    expect(button).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Escape}");
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("redirects old site URLs", () => {
    renderAt("/ArtificialIntelligence");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("One engineer.");
  });

  it("shows a helpful 404 for unknown pages", () => {
    renderAt("/no-such-page");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("isn’t on the record");
  });
});
