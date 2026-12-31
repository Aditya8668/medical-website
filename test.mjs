import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
const url = process.env.TEST_URL || "http://localhost:5173";
try {
  const errors = [];
  for (const width of [1440, 768, 390, 320]) {
    const page = await browser.newPage({
      viewport: { width, height: 850 },
      reducedMotion: width === 320 ? "reduce" : "no-preference",
    });
    page.setDefaultTimeout(5500);
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(url, { waitUntil: "networkidle" });
    const find = (s) => page.locator(s);
    const fits = async () =>
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "Overflow " + width,
      );
    await fits();
    assert.equal(await find(".tile").count(), 6);
    assert.equal(await find(".rx").count(), 2);
    assert.equal(await find("input[type=file]").count(), 0);
    assert.match(await find(".map").getAttribute("href"), /google.com\/maps/);
    await find(".actions a").first().click();
    await page.waitForFunction(
      () =>
        Math.abs(
          document.querySelector("#catalogue").getBoundingClientRect().top -
            document.querySelector("header").offsetHeight,
        ) < 5,
    );
    await find("input[type=search]").fill("ingredient A");
    assert.equal(await find("article").count(), 1);
    await find("input[type=search]").fill("xyz");
    assert.equal(await find("article").count(), 0);
    await page.getByText("Reset search").click();
    await find(".filters button").nth(2).click();
    assert.equal(await find("article").count(), 1);
    const language = find(".language select");
    const theme = find(".theme select");
    await page.emulateMedia({ colorScheme: "dark" });
    await page.waitForSelector("html[data-theme=dark]");
    await theme.selectOption("light");
    await page.waitForSelector("html[data-theme=light]");
    await page.emulateMedia({ colorScheme: "light" });
    await theme.selectOption("dark");
    await language.selectOption("hi");
    await page.waitForSelector("html[lang=hi-IN][data-theme=dark]");
    assert.match(await find(".hero h1").innerText(), /भरोसेमंद/);
    await find("input[type=search]").fill("रक्तचाप");
    assert.equal(await find("article").count(), 1);
    await fits();
    await language.selectOption("mr");
    await page.waitForSelector("html[lang=mr-IN]");
    await fits();
    if (width <= 1100) await find(".hamburger").click();
    await find("nav a").nth(4).click();
    await page.waitForTimeout(1300);
    await find("summary").first().click();
    assert.equal(await find("details[open]").count(), 1);
    await find("aside a").last().click();
    await page.waitForTimeout(1250);
    assert(
      await find("#contact").evaluate(
        (el) => el.getBoundingClientRect().top < innerHeight,
      ),
    );
    await find("form input").fill("Example");
    await find("textarea").fill("Opening hours?");
    await find("form button").click();
    assert.match(await find("[role=status]").innerText(), /Opening hours/);
    await language.selectOption("hi");
    for (const path of ["privacy", "terms", "disclaimer"]) {
      await page.goto(url + "/" + path);
      await page.waitForSelector("html[lang=hi-IN][data-theme=dark]");
      assert.match(await find(".policy h1").innerText(), /[\u0900-\u097F]/);
      await fits();
      assert.equal(await find(".policy h1").count(), 1);
    }
    await theme.selectOption("system");
    await page.waitForSelector("html[data-theme=light]");
    await language.selectOption("en");
    await page.waitForSelector("html[lang=en-IN]");
    await page.close();
    console.log("PASS", width);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
