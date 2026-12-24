/** Site-wide metadata: one place for page titles, descriptions and navigation. */
import { inWords, tenure, yearsInFinance } from "./content/facts";

export const person = {
  name: "Ivan J. Lamont",
  shortName: "Ivan Lamont",
  email: "ivanlamont@yahoo.com",
  location: "San Francisco Bay Area",
  github: "https://github.com/ivanlamont",
  linkedin: "https://www.linkedin.com/in/ivan-lamont-18736a8/",
  chess: "https://www.chess.com/member/ivanlamont/",
  youtube: "https://www.youtube.com/channel/UCa358WYu6UT7h09YhxAyx6A",
  credly: "https://www.credly.com/badges/396fea86-89e6-453c-9ad3-ba0389f37e84/linked_in_profile",
};

export type PageMeta = {
  path: string;
  nav?: string;
  title: string;
  description: string;
};

export const pages: PageMeta[] = [
  {
    path: "/",
    title: "Ivan J. Lamont: independent CTO, technical leader and advisor in financial technology",
    description: `Independent CTO and hands-on engineer. ${yearsInFinance(true)} building prime brokerage, trading and portfolio systems, more than ${inWords(tenure.executive)} of them as an executive; in 2026, a full platform designed and built with Claude.`,
  },
  {
    path: "/work",
    nav: "Work",
    title: "The platform I built: Investrlot, The ARC and Frontier | Ivan J. Lamont",
    description:
      "Investrlot, prime-brokerage-in-a-box; The ARC, relationship intelligence; Frontier, portfolio risk. Designed and built by Ivan J. Lamont, in production on AWS and Azure.",
  },
  {
    path: "/ai",
    nav: "Claude & AI",
    title: "Building with Claude | Ivan J. Lamont",
    description:
      "How one engineer ships at the pace of a team: specifications, parallel Claude Code sessions alongside Codex and Cursor, tens of thousands of tests, and groups of AI agents that check each other inside deterministic guardrails.",
  },
  {
    path: "/career",
    nav: "Career",
    title: `Career: ${yearsInFinance()} in the machinery of markets | Ivan J. Lamont`,
    description:
      "From Dublin trading floors to San Francisco prime brokerage: the systems, teams and decisions behind Ivan J. Lamont's career in financial technology.",
  },
  {
    path: "/personal",
    nav: "Personal",
    title: "Off the clock: pilot, chess player, guitar builder | Ivan J. Lamont",
    description: "Commercial pilot, d4 chess player, guitar builder, former frontman and soccer referee.",
  },
  {
    path: "/contact",
    nav: "Contact",
    title: "Contact | Ivan J. Lamont",
    description: "Bring Ivan J. Lamont a hard problem: a platform to build, a system to rescue, or a decision to make.",
  },
];

/** Old URLs from the previous site, kept alive as redirects. */
export const legacyRedirects: Record<string, string> = {
  "/FinancialServices": "/career",
  "/ArtificialIntelligence": "/ai",
  "/Education": "/career",
  "/Mobile": "/career",
  "/Manager": "/career",
  "/Principles": "/career",
  "/Languages": "/work",
  "/Tech": "/work",
  "/About": "/personal",
};

export function metaFor(path: string): PageMeta {
  return pages.find((p) => p.path === path) ?? {
    path,
    title: "Page not found | Ivan J. Lamont",
    description: "This page does not exist.",
  };
}
