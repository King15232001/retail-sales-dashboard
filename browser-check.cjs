const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  { pathToFileURL } = require("node:url"),
  fs = require("node:fs");
async function check() {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({ viewport: { width: 1320, height: 910 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.setDefaultTimeout(10000);
    const click = (name) => p.getByRole("button", { name, exact: true }).click();
    const shot = async () => {
      if (!process.argv[2]) await p.evaluate(() => document.fonts.ready);
      if (!process.argv[2]) await p.screenshot({ path: "preview.png", fullPage: true });
    };
    p.on("pageerror", (e) => console.warn(e.message));
    await p.goto(process.argv[2] || pathToFileURL(process.cwd() + "/index.html").href);
    await p.waitForSelector(".big");
    await shot();
    await p.locator(".kpi").nth(1).click();
    assert.match(await p.innerText(".mid"), /Contribution trend/);
    await p.locator(".plot rect").first().hover();
    assert.match(await p.innerText("#tip"), /Jan/);
    await p.click("#reset");

    await p.selectOption("#f3", "Marketplace");
    await p.selectOption("#f4", "Wearables");
    assert.equal((await p.locator(".big").allTextContents())[2], "4.8%");
    await p.selectOption('select[aria-label="Breakdown"]', "5");
    const download = p.waitForEvent("download");
    await click("↓ CSV");
    assert.match(fs.readFileSync(await (await download).path(), "utf8"), /Sport watch/);
    await p.click("#reset");
    assert.equal(await p.locator("td:first-child").count(), 4);
    await p.setViewportSize({ width: 390, height: 844 });
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= 390));
    assert.deepEqual(errors, []);
    console.log("PASS", await p.title());
  } finally {
    await b.close();
  }
}
check().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
