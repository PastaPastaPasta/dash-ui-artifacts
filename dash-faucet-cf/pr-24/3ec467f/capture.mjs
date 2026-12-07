import { chromium } from "playwright";
import fs from "node:fs";
const [root, out] = process.argv.slice(2);
const live = JSON.parse(fs.readFileSync(new URL("./live.json", import.meta.url)));
const base = { ...live, status: "ok", dailyBudgetSats: 50_000_000_000, codeDailyBudgetSats: 25_000_000_000, runwayWarnDays: 7,
  amountLimits: { turnstileAbove: 2, publicMax: 25, signedInMax: 5000, perIpDaily: 25 }, invitationsUnfunded: false };
const states = {
  healthy: { ...base, balance: 5000, balanceSats: 500_000_000_000, avgDailySpendSats: 13_000_000_000, runwayDays: 38.4, reserveWarning: null },
  short: { ...base, balance: 800, balanceSats: 80_000_000_000, avgDailySpendSats: 13_000_000_000, runwayDays: 6.1, reserveWarning: "low_runway" },
};
fs.writeFileSync(`${out}/fixtures.json`, JSON.stringify(states, null, 2));
const browser = await chromium.launch();
const sizes = { desktop: { width: 1440, height: 1000 }, phone: { width: 390, height: 844 } };
for (const [state, status] of Object.entries(states))
for (const [device, viewport] of Object.entries(sizes)) for (const scheme of ["light", "dark"]) {
  const ctx = await browser.newContext({ viewport, colorScheme: scheme, deviceScaleFactor: device === "phone" ? 2 : 1, isMobile: device === "phone", hasTouch: device === "phone" });
  const page = await ctx.newPage();
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.pathname === "/api/status") return route.fulfill({ json: status });
    if (url.pathname.startsWith("/api/me")) return route.fulfill({ status: 401, json: { error: "signed out" } });
    if (url.hostname !== "faucet.local") return route.abort();
    const p = url.pathname === "/" ? "/index.html" : url.pathname;
    return fs.existsSync(root + p) ? route.fulfill({ path: root + p }) : route.fulfill({ status: 404, body: "" });
  });
  await page.goto("http://faucet.local/");
  await page.waitForFunction(() => /days left/.test(document.getElementById("coreReserveCoverage")?.textContent || ""));
  await page.locator("#reserveSummary").scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const info = await page.evaluate(() => ({ state: document.getElementById("coreReserve").dataset.state, label: document.getElementById("coreReserveCoverage").textContent, bal: document.getElementById("coreReserveBalance").textContent }));
  console.log(state, device, scheme, JSON.stringify(info));
  await page.screenshot({ path: `${out}/reserve-${state}-${device}-${scheme}.png` });
  await ctx.close();
}
await browser.close();
