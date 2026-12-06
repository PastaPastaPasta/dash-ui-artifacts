import { chromium } from "playwright";
import fs from "node:fs";
const [root, out] = process.argv.slice(2);
const status = {
  status: "ok", network: "testnet", coreFaucetAmount: 1, balance: 267, providers: [], rateLimits: {},
  invitationsEnabled: true, invitationNetwork: "mainnet", invitationAmount: 0.03, invitationMaxPerRequest: 1,
  invitationInventory: { available: 0, preparing: 0, issued: 3 },
  invitationDepositAddress: "Xm77DBJzsf6aMBSb25BAzTNxcjgvUECEeB",
  invitationBalance: 0.00783632, invitationBalanceSats: 783632, invitationsUnfunded: true,
};
fs.writeFileSync(`${out}/fixture-status.json`, JSON.stringify(status, null, 2));
const browser = await chromium.launch({ executablePath: process.env.HOME + "/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome" });
const sizes = { desktop: { width: 1440, height: 1000 }, phone: { width: 390, height: 844 } };
for (const [device, viewport] of Object.entries(sizes)) for (const scheme of ["light", "dark"]) {
  const ctx = await browser.newContext({ viewport, colorScheme: scheme, deviceScaleFactor: device === "phone" ? 2 : 1, isMobile: device === "phone", hasTouch: device === "phone" });
  const page = await ctx.newPage();
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.pathname === "/api/status") return route.fulfill({ json: status });
    if (url.hostname !== "faucet.local") return route.abort();
    const p = url.pathname === "/invitations" ? "/invitations.html" : url.pathname;
    return fs.existsSync(root + p) ? route.fulfill({ path: root + p }) : route.fulfill({ status: 404 });
  });
  await page.goto("http://faucet.local/invitations");
  await page.waitForSelector("#invitationPausedNotice:not([hidden])");
  await page.waitForTimeout(800);
  const info = await page.evaluate(() => {
    const n = document.getElementById("invitationPausedNotice");
    const cs = getComputedStyle(n);
    return { btnHidden: document.getElementById("invitationBtn").hidden, border: cs.borderColor, bg: cs.backgroundColor,
      fix: /\bfix/i.test(document.body.innerText), btnTexts: [...document.querySelectorAll("button,a.dh-btn")].filter(b => b.offsetParent).map(b => b.textContent.trim()) };
  });
  console.log(device, scheme, JSON.stringify(info));
  await page.screenshot({ path: `${out}/invitations-unfunded-${device}-${scheme}.png`, fullPage: false });
  await ctx.close();
}
await browser.close();
