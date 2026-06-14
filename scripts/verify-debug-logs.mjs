import { chromium } from "playwright";

const logs = [];
const errors = [];
const warnings = [];

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

page.on("console", (msg) => {
  const text = msg.text();
  if (msg.type() === "error") errors.push(text);
  else if (msg.type() === "warning") warnings.push(text);
  else if (text.includes("[debug]")) logs.push(text);
});
page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));

await page.goto("http://localhost:3000/farmland/new", {
  waitUntil: "networkidle",
});
await page.waitForTimeout(500);

await page.locator('input[placeholder="Name your farmland"]').fill("Test Farm");
const farmName = await page
  .locator('input[placeholder="Name your farmland"]')
  .inputValue();

await page.locator("button", { hasText: "Row crops" }).first().click();
await page.waitForTimeout(200);
const typeBg = await page
  .locator("button", { hasText: "Row crops" })
  .first()
  .evaluate((el) => el.style.background);

await page.locator("button", { hasText: "Self owned" }).first().click();
await page.waitForTimeout(200);
const ownBg = await page
  .locator("button", { hasText: "Self owned" })
  .first()
  .evaluate((el) => el.style.background);

await page.locator("button", { hasText: "Maximize yield" }).first().click();
await page.waitForTimeout(200);
const goalBg = await page
  .locator("button", { hasText: "Maximize yield" })
  .first()
  .evaluate((el) => el.style.background);

await page.locator("select").nth(0).selectOption("Story");
await page.locator("select").nth(1).selectOption("Iowa");
const county = await page.locator("select").nth(0).inputValue();
const state = await page.locator("select").nth(1).inputValue();

await page.locator('button:has-text("Find my farm")').click();
await page.waitForTimeout(200);
await page.locator('input[placeholder="Farm number"]').fill("4821");
await page.locator('button:has-text("Find my farm")').click();
await page.waitForTimeout(2000);
const mapVisible = await page
  .locator(".leaflet-container")
  .isVisible()
  .catch(() => false);

const expected = [
  "farm name onChange",
  "type tag onClick",
  "ownership tag onClick",
  "goal tag onClick",
  "county onChange",
  "state onChange",
  "Find My Farm clicked",
];

console.log(
  JSON.stringify(
    {
      debugLogs: logs,
      consoleErrors: errors,
      consoleWarnings: warnings,
      state: {
        farmName,
        county,
        state,
        typeSelected: typeBg.includes("238, 255, 243"),
        ownershipSelected: ownBg.includes("238, 255, 243"),
        goalSelected: goalBg.includes("238, 255, 243"),
        mapVisible,
      },
      logsExpected: expected.map((key) => ({
        key,
        found: logs.some((l) => l.includes(key)),
      })),
    },
    null,
    2
  )
);

await browser.close();
