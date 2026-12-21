// Full-page screenshots through headless Chrome's DevTools protocol (no Playwright needed).
// Usage: node scripts/screenshots.mjs <baseUrl> <outDir> [paths...] [--widths=1440,390] [--viewport-only]
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const args = process.argv.slice(2);
const flags = Object.fromEntries(args.filter((a) => a.startsWith("--")).map((a) => a.slice(2).split("=")));
const [base, outDir, ...paths] = args.filter((a) => !a.startsWith("--"));
const widths = (flags.widths ?? "1440,390").split(",").map(Number);
const chrome = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 9300 + Math.floor(Math.random() * 500);

mkdirSync(outDir, { recursive: true });
const proc = spawn(chrome, [
  "--headless=new",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "shots-"))}`,
  "--hide-scrollbars",
  "--no-first-run",
  "about:blank",
]);

async function json(url, method = "GET") {
  for (let i = 0; i < 50; i++) {
    try {
      return await (await fetch(url, { method })).json();
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  throw new Error("Chrome did not start");
}

const target = await json(`http://127.0.0.1:${port}/json/new?about:blank`, "PUT");
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0;
const pending = new Map();
const listeners = [];
ws.addEventListener("message", (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  } else listeners.forEach((l) => l(msg));
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const n = ++id;
    pending.set(n, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result)));
    ws.send(JSON.stringify({ id: n, method, params }));
  });
const once = (method) => new Promise((r) => listeners.push((m) => m.method === method && r(m)));

await send("Page.enable");
await send("Runtime.enable");
listeners.push((m) => {
  if (m.method === "Runtime.exceptionThrown") console.error("  page exception:", m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
  if (m.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(m.params.type))
    console.error(`  console.${m.params.type}:`, m.params.args.map((a) => a.value ?? a.description).join(" "));
});
for (const path of paths.length ? paths : ["/"]) {
  for (const width of widths) {
    const mobile = width < 700;
    const height = mobile ? 844 : 900;
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
    const loaded = once("Page.loadEventFired");
    await send("Page.navigate", { url: base + path });
    await loaded;
    await send("Runtime.evaluate", { expression: "document.fonts.ready", awaitPromise: true });
    // Trigger lazy images, then return to the top.
    await send("Runtime.evaluate", {
      expression: `(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))); scrollTo({ top: 0, behavior: 'instant' }); await new Promise(r => setTimeout(r, 400)); })()`,
      awaitPromise: true,
    });
    const { cssContentSize } = await send("Page.getLayoutMetrics");
    const full = flags["viewport-only"] === undefined;
    const shot = await send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: full,
      clip: { x: 0, y: 0, width, height: full ? Math.ceil(cssContentSize.height) : height, scale: 1 },
    });
    const name = `${(path === "/" ? "home" : path.slice(1).replace(/\//g, "-")) || "home"}-${width}.png`;
    writeFileSync(join(outDir, name), Buffer.from(shot.data, "base64"));
    console.log(`${name} (${Math.ceil(cssContentSize.height)}px tall)`);
  }
}
ws.close();
proc.kill();
process.exit(0);
