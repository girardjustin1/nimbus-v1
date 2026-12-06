// Captures the prototype screens that are shown inside a desktop display on the section
// front pages (Start Here › Overview, the DAS and Performance Insights rounds, Transition).
//
//   npm run proto:dev                                   (in another terminal; serves :5195)
//   node scripts/capture-device-screens.mjs <out-dir>   (PROTO_URL=http://localhost:5196/ if 5195 is taken)
//
// Each PNG is 3200×2118, the proportions of the display's screen (5120:3390). The PNGs are
// the input, not the picture on the page. They go into the ls.graphics mockup "Monitor Clay
// Mockups, Scene 03" (mockup_id 64be67da387b651745b2777b, placeholder "1", device_ui "none")
// with:
//   - background: a gradient at angle 0 from #FCFAF9 (position 0) to #E6F6F6 (position 1)
//   - the "Reflection" layer hidden (with it on, the screen looks washed out)
//   - jpeg, rendered at 3000×2250
// The renders are saved as src/pages/intro/devices/<name>.jpg at 1600px wide.
import { mkdirSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const out = process.argv[2];
if (!out) {
    console.error("Usage: node scripts/capture-device-screens.mjs <out-dir>");
    process.exit(1);
}
const base = process.env.PROTO_URL ?? "http://localhost:5195/";
mkdirSync(out, { recursive: true });

const WIDTH = 1600;
const HEIGHT = 1059;

/** [file, prototype path, optional act] */
const SHOTS = [
    // Start Here › Overview
    [
        "app-pi",
        "app/v1/#/pi-query-line",
        (p) =>
            p
                .getByText(/^collapse$/i)
                .first()
                .click({ timeout: 3000 })
                .catch(() => {}),
    ],
    ["app-realtime", "app/v1/#/realtime"],
    ["app-campaigns", "app/v1/#/campaigns"],
    // Transition, and the Performance Insights rounds: the same pages with Round 1 applied
    ["app-v2-realtime", "app/v2/#/realtime"],
    ["app-v2-key-metrics", "app/v2/#/key-metrics"],
    // Prototypes › Deal Activation System › Rounds
    ["das-v6-setup", "das/v6/#/setup-ready"],
    ["das-v6-campaigns", "das/v6/#/campaigns"],
    ["das-v6", "das/v6/#/view-a-at-risk", (p) => p.locator("#v-delivery").scrollIntoViewIfNeeded()],
    ["das-v6-performance", "das/v6/#/view-d"],
    // Prototypes › Performance Insights › Rounds
    ["pi-v2-query", "performance-insights/v2/#/pi-query"],
];

const browser = await chromium.launch();
for (const [file, route, act] of SHOTS) {
    // A fresh page per shot: screens read their hash params on load.
    const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 2 });
    await page.goto(base + route, { waitUntil: "networkidle" });
    await page.waitForTimeout(700);
    // Hide the dark prototype toolbar: these are pictures of the product, not of the prototype frame.
    await page.evaluate(() => {
        const t = document.querySelector("#root > div.sticky");
        if (t) t.style.display = "none";
    });
    if (act) {
        await act(page);
        await page.waitForTimeout(500);
    }
    await page.screenshot({ path: path.join(out, `${file}.png`), type: "png" });
    await page.close();
    console.log(`  ✓ ${file}`);
}
await browser.close();
