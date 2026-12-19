import { expect, type Page, test } from "@playwright/test";

/** The clock fills in once the page's scripts are running. */
const ready = (page: Page) => expect(page.locator(".n-fclock")).toHaveText(/\d\d:\d\d/);

const routes = ["/", "/case-studies", "/about", "/services", "/contact"];

for (const route of routes) {
  test(`${route} loads cleanly and never scrolls sideways`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    for (const width of [390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    }
    expect(errors).toEqual([]);
  });
}

test("menu navigates, closes and lands at the top", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 300));
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "About Us" }).click();
  await expect(page).toHaveURL("/about");
  await expect(page).toHaveTitle("About us | NOIR®");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("menu works by keyboard", async ({ page }) => {
  await page.goto("/");
  const open = page.getByRole("button", { name: "Open menu" });
  await open.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  // The page behind is out of reach
  await expect(page.locator("main").locator("xpath=..")).toHaveAttribute("inert", "");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(open).toBeFocused();
});

test("a hard wheel flick is speed-limited", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 500 });
  await page.goto("/");
  await ready(page);
  // Test against a page long enough to outrun the cap
  await page.addStyleTag({ content: "main{min-height:20000px}" });
  await page.mouse.move(600, 250);
  const speed = page.evaluate(
    () =>
      new Promise<{ top: number; end: number }>((resolve) => {
        const samples: [number, number][] = [];
        const start = performance.now();
        const read = (now: number) => {
          samples.push([now, window.scrollY]);
          if (now - start < 1500) return requestAnimationFrame(read);
          const [t0, y0] = samples[0];
          const [t1, y1] = samples[samples.length - 1];
          resolve({ top: ((y1 - y0) / (t1 - t0)) * 1000, end: y1 });
        };
        requestAnimationFrame(read);
      }),
  );
  for (let i = 0; i < 30; i++) await page.mouse.wheel(0, 2000);
  const { top, end } = await speed;
  expect(end).toBeGreaterThan(100);
  expect(top).toBeLessThan(2700);
});

test("reduced motion shows everything at once", async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto("/about");
  await ready(page);
  await page.getByRole("button", { name: "Open menu" }).click();
  const clip = page.getByRole("dialog");
  await expect(clip).toBeVisible();
  await expect
    .poll(() => clip.evaluate((el) => getComputedStyle(el).clipPath), { timeout: 400 })
    .toMatch(/inset\(0(px|%)?( 0(px|%)?)*\)/);
  await page.close();
});

test("studio clock shows the time", async ({ page }) => {
  await page.goto("/");
  await ready(page);
});
