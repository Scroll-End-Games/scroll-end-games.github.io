// Draws images/share.png, the picture a link to this page shows when it is shared (1200 x 630, the size
// Facebook, X, LinkedIn and messengers ask for): the Scroll End Games logo with its name, from the logo's own
// SVG in images/, drawn by this PC's Chrome without a window. Nothing is uploaded.
//   node _tools/make-share.mjs            -> images/share.png (the light one)
//   node _tools/make-share.mjs <folder>   -> share-light.png and share-dark.png into <folder>, to compare
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
const ROOT = fileURLToPath(new URL("../", import.meta.url));
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = process.argv[2];
const LOOKS = { light: { ground: "#E7EAE9", logo: "logo-on-light.svg" }, dark: { ground: "#1E2D36", logo: "logo-on-dark.svg" } };
const page = (look) => {
  const svg = readFileSync(join(ROOT, "images", look.logo), "utf8").replace(/<\?xml[^>]*>/, "").replace(/width="\d+" height="\d+"/, 'width="954" height="204"');
  return `<!doctype html><meta charset="utf-8"><body style="margin:0;width:1200px;height:630px;display:flex;align-items:center;justify-content:center;background:${look.ground}">${svg}</body>`;
};
const wait = (ms) => new Promise((d) => setTimeout(d, ms));
const profile = mkdtempSync(join(tmpdir(), "share-"));
const DP = 9371;
const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${DP}`, `--user-data-dir=${profile}`, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
let target; for (let i = 0; i < 60 && !target; i++) { try { target = (await (await fetch(`http://127.0.0.1:${DP}/json/list`)).json()).find((p) => p.type === "page"); } catch {} if (!target) await wait(250); }
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((d) => { ws.onopen = d; });
let id = 1; const pending = new Map(); ws.onmessage = (e) => { const m = JSON.parse(e.data); if (pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); } };
const send = (method, params = {}) => new Promise((d) => { const i = id++; pending.set(i, d); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
for (const [name, look] of Object.entries(LOOKS)) {
  if (!OUT && name !== "light") continue;
  const { frameId } = (await send("Page.getFrameTree")).frameTree.frame;
  await send("Page.setDocumentContent", { frameId: frameId ?? (await send("Page.getFrameTree")).frameTree.frame.id, html: page(look) });
  await wait(400);
  const shot = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
  const file = OUT ? join(OUT, `share-${name}.png`) : join(ROOT, "images", "share.png");
  writeFileSync(file, Buffer.from(shot.data, "base64"));
  console.log(`${file}: 1200 x 630, ${Buffer.from(shot.data, "base64").length} bytes`);
}
ws.close(); chrome.kill(); await wait(500); try { rmSync(profile, { recursive: true, force: true }); } catch {}
