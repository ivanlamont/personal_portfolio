/**
 * Every number on the site lives here, next to where it came from.
 * Sources: the research dossier (repository histories, GitHub’s API, cloud inventories,
 * Google Patents, TIME.com). If a figure is not in this file, it should not be on the site.
 */
import contributions from "./contributions.json";

export type Figure = {
  value: string;
  label: string;
  source: string;
};

/**
 * Career tenure. Change a number here and every page, meta description and test follows
 * (the social card, scripts/og.html, prints them as text: re-render public/og.jpg if they change).
 * `finance`: financial-systems work since the early 1990s in Dublin; in the US since 1994.
 * `executive`: executive-level roles since 2004 (CTO, GoCar; Director, BTIG; VP, Jordan Park; CTO, Dangan Technology).
 */
export const tenure = {
  finance: 35,
  financeSource: "Financial-systems work since the early 1990s in Dublin; in the US since 1994.",
  executive: 20,
  executiveSource: "CTO, GoCar (2004); Director, BTIG (2007 to 2023); VP, Jordan Park; CTO, Dangan Technology.",
};

const ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
/** 20 to 99 as words, for prose: 35 becomes "thirty-five". */
export function inWords(n: number): string {
  const t = TENS[Math.floor(n / 10)];
  const o = ONES[n % 10];
  return o ? `${t}-${o}` : t;
}
/** "Thirty-five years" style phrase, capitalised when asked. */
export const yearsInFinance = (cap = false) => {
  const w = `${inWords(tenure.finance)} years`;
  return cap ? w[0].toUpperCase() + w.slice(1) : w;
};

const privateShare = Math.floor((contributions.private / contributions.total) * 100);
const activeDays = contributions.counts.filter((n) => n > 0).length;

export const github = {
  total: contributions.total,
  privateCount: contributions.private,
  privateShare,
  activeDays,
  days: contributions.counts.length,
  start: contributions.start,
  end: contributions.end,
  counts: contributions.counts,
  /** Calendar-year totals from GitHub’s contributionsCollection. */
  byYear: [
    { year: 2013, total: 1 },
    { year: 2014, total: 3 },
    { year: 2015, total: 1 },
    { year: 2016, total: 0 },
    { year: 2017, total: 0 },
    { year: 2018, total: 0 },
    { year: 2019, total: 9 },
    { year: 2020, total: 6 },
    { year: 2021, total: 0 },
    { year: 2022, total: 0 },
    { year: 2023, total: 2 },
    { year: 2024, total: 85 },
    { year: 2025, total: 131 },
    { year: 2026, total: 9325 },
  ],
};

export const headlineFigures: Figure[] = [
  {
    value: `${tenure.finance} years`,
    label: "designing and building the systems behind prime brokerage, trade execution, order management and portfolio accounting.",
    source: tenure.financeSource,
  },
  {
    value: `${tenure.executive}+ years`,
    label: "as an executive: a CTO in 2004, sixteen years a Director at BTIG, then Vice President, then CTO again.",
    source: tenure.executiveSource,
  },
  {
    value: "9,400+",
    label: `GitHub contributions in the last twelve months, ${privateShare}% of them in private company repositories.`,
    source: "GitHub contribution calendar, Dec 2025 to Dec 2026",
  },
  {
    value: "~3,600",
    label: "commits across fourteen platform repositories in 2026. One human author.",
    source: "Repository histories, ARX-Prime organisation",
  },
  {
    value: "~29,000",
    label: "automated test cases guarding the platform’s numbers.",
    source: "Test-suite counts across the platform repositories",
  },
  {
    value: "2,886",
    label: "commits co-authored with Claude Code, across 22 repositories.",
    source: "Co-Authored-By trailers, counted on HEAD",
  },
];

/** Claude co-authored commits / total commits, per repository (counted on HEAD). */
export const claudeShare = [
  { repo: "Investrlot", claude: 1979, total: 2530 },
  { repo: "ARC", claude: 253, total: 365 },
  { repo: "Concierge", claude: 192, total: 275 },
  { repo: "Auditor", claude: 130, total: 134 },
  { repo: "AI-ATC", claude: 41, total: 111 },
  { repo: "Frontier", claude: 38, total: 51 },
  { repo: "ARXPB.com", claude: 38, total: 38 },
  { repo: "edi_loader", claude: 35, total: 47 },
];

/** Repositories with commits since 2025-12-20 that use each technology (27 repos, clones excluded). */
export const toolsInUse = [
  { name: ".NET 8 to 11 (C#, ASP.NET Core, EF Core)", repos: 22 },
  { name: "Claude Code", repos: 22 },
  { name: "Docker", repos: 18 },
  { name: "GitHub Actions", repos: 16 },
  { name: "PostgreSQL", repos: 16 },
  { name: "xUnit", repos: 14 },
  { name: "Python", repos: 11 },
  { name: "AWS SDK", repos: 10 },
  { name: "CloudFormation", repos: 9 },
  { name: "gRPC", repos: 7 },
  { name: "Anthropic SDK / Claude on Bedrock", repos: 6 },
  { name: "Blazor", repos: 5 },
  { name: "Testcontainers", repos: 5 },
  { name: "Kotlin", repos: 4 },
  { name: "Bicep", repos: 4 },
  { name: "Twilio and ElevenLabs", repos: 3 },
  { name: "Flutter", repos: 2 },
  { name: "Terraform and Kubernetes", repos: 2 },
];
export const toolsRepoCount = 27;

export const aws = [
  { service: "ECS on Fargate", count: "11 clusters, ~30 running tasks" },
  { service: "RDS PostgreSQL 17 and 18", count: "9 instances, 2 Multi-AZ" },
  { service: "Lambda", count: "16 functions" },
  { service: "ECR", count: "44 repositories" },
  { service: "S3", count: "35 buckets" },
  { service: "CloudWatch", count: "~128 alarms" },
  { service: "Secrets Manager", count: "~120 secrets" },
  { service: "Route 53", count: "8 hosted zones" },
  { service: "ALB / ElastiCache", count: "4 / 2" },
  { service: "Bedrock", count: "Claude models, called from code" },
];

export const azure = [
  { service: "App Service for Linux containers", count: "5 plans, 5 web apps" },
  { service: "Container Apps", count: "1 environment" },
  { service: "PostgreSQL Flexible Server", count: "2 servers" },
  { service: "Container Registry", count: "3 registries" },
  { service: "Entra External ID", count: "2 customer directories" },
  { service: "Azure OpenAI / AI Services", count: "1 account" },
  { service: "Key Vault, Storage, App Insights", count: "Across 2 subscriptions" },
];
