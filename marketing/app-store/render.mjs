// Renders every slide in slides.mjs to out/<app>/<file> at 1320×2868.
//
//   cd marketing/app-store
//   npm install
//   npm run render            # all apps
//   npm run render trainiq    # one app
//
// Uses the installed Google Chrome if there is one, otherwise Playwright's
// own Chromium (run `npx playwright install chromium` once for that).

import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { apps } from "./slides.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const W = 1320;
const H = 2868;

const only = process.argv[2];
const targets = Object.entries(apps).filter(([name]) => !only || name === only);
if (!targets.length) {
  console.error(`Unknown app "${only}". Choose from: ${Object.keys(apps).join(", ")}`);
  process.exit(1);
}

let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
} catch {
  browser = await chromium.launch();
}

const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const problems = [];

for (const [name, app] of targets) {
  const outDir = join(here, "out", name);
  await mkdir(outDir, { recursive: true });

  for (const slide of app.slides) {
    await page.goto(pathToFileURL(join(here, "template.html")).href);
    const image = pathToFileURL(resolve(here, app.shots, slide.image)).href;
    const info = await page.evaluate((s) => window.renderSlide(s), { ...slide, image });

    if (info.fonts.some((f) => !f.endsWith("loaded"))) problems.push(`${name}/${slide.file}: font not loaded ${info.fonts}`);
    if (info.copyOverflow) problems.push(`${name}/${slide.file}: headline block overflows`);
    if (info.subOverflow) problems.push(`${name}/${slide.file}: subhead wider than one line`);
    if (info.headlineLines > 2) problems.push(`${name}/${slide.file}: headline is ${info.headlineLines} lines`);

    const out = join(outDir, slide.file);
    await page.screenshot({ path: out, type: "png", clip: { x: 0, y: 0, width: W, height: H }, omitBackground: false });
    console.log(`${name}/${slide.file}  lines=${info.headlineLines}  "${slide.headline.replace(/\*/g, "")}"`);
  }
}

await browser.close();

if (problems.length) {
  console.error("\nProblems:\n  " + problems.join("\n  "));
  process.exit(1);
}
