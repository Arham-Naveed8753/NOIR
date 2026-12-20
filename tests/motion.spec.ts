import { expect, type Page, test } from "@playwright/test";

const open = async (page: Page, path: string) => {
  await page.goto(path);
  // The clock fills in once the page's scripts are running
  await expect(page.locator(".n-fclock")).toHaveText(/\d\d:\d\d/);
};

/** Scroll to a point in a pinned scene: 0 is where it pins, 1 is where it lets go. */
const scrollInto = (page: Page, selector: string, progress: number) =>
  page.locator(selector).evaluate((el, p) => {
    const { top, height } = el.getBoundingClientRect();
    window.scrollTo(0, window.scrollY + top + (height - window.innerHeight) * p);
  }, progress);

const nav = ".n-navwrap";

test("home: projects open in turn and the header follows the light", async ({ page }) => {
  await open(page, "/");
  const captions = page.locator(".n-work [data-caption].is-on");
  // Places where each project is fully open and at rest
  for (const [progress, title] of [
    [0.17, "After hours"],
    [0.36, "Side B"],
    [0.56, "Five floors down"],
    [0.76, "The empty chair"],
  ] as const) {
    await scrollInto(page, ".n-work", progress);
    await expect(captions).toHaveCount(1);
    await expect(captions.getByRole("heading")).toHaveText(title);
    await expect(page.locator(".n-workhud")).toHaveClass(/is-on/);
    await expect(page.locator(nav)).toHaveAttribute("data-theme", "dark");
  }
  await scrollInto(page, ".n-work", 1);
  await expect(captions.getByRole("heading")).toHaveText("Lights on");
  await expect(page.locator(nav)).toHaveAttribute("data-theme", "light");
  await expect(page.locator(".n-workhud")).not.toHaveClass(/is-on/);
  await scrollInto(page, ".n-doorway", 0.95);
  await expect(page.locator(nav)).toHaveAttribute("data-theme", "neon");
});

test("home: the statement lights word by word", async ({ page }) => {
  await open(page, "/");
  const lit = page.locator(".n-w.is-lit");
  await scrollInto(page, ".n-read", 0);
  await expect.poll(() => lit.count()).toBeLessThan(5);
  await scrollInto(page, ".n-read", 1);
  await expect(lit).toHaveCount(9);
});

test("home: leaving hands the footer and header back", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await open(page, "/");
  await scrollInto(page, ".n-contact", 0);
  await page.locator(".n-contact").getByRole("link", { name: "Start a project" }).click();
  await expect(page).toHaveURL("/contact");
  await expect(page.locator(nav)).toHaveAttribute("data-theme", "dark");
  await expect(page.locator(".n-fwrap")).not.toHaveAttribute("data-caption");
  await expect(page.locator(".n-fcta")).toHaveCSS("opacity", "1");
  await page.goBack();
  await expect(page).toHaveURL("/");
  await scrollInto(page, ".n-work", 0.17);
  await expect(page.locator(".n-work [data-caption].is-on")).toHaveCount(1);
  expect(errors).toEqual([]);
});

test("services: chips and links land on their service", async ({ page }) => {
  const offCentre = (n: number) =>
    page.locator(`#sv-${n}`).evaluate((el) => {
      const { left, width } = el.getBoundingClientRect();
      return Math.abs(left + width / 2 - window.innerWidth / 2);
    });
  await open(page, "/services");
  await page.getByRole("link", { name: "Campaigns" }).click();
  await expect.poll(() => offCentre(4), { timeout: 10_000 }).toBeLessThan(40);
  await expect(page.locator(".sv-segs .on")).toHaveCount(4);

  // A link followed while already on the page
  await page.goto("/services#sv-6");
  await expect.poll(() => offCentre(6)).toBeLessThan(40);
  // And one that opens the page
  await page.goto("about:blank");
  await open(page, "/services#sv-3");
  await expect.poll(() => offCentre(3)).toBeLessThan(40);
});

test("services: stacks on narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await open(page, "/services");
  await expect(page.locator(".sv-hud")).toBeHidden();
  await page.locator("#sv-3").evaluate((el) => el.scrollIntoView({ block: "center" }));
  await expect
    .poll(() => page.locator("#sv-3").evaluate((el) => Number(el.style.getPropertyValue("--o"))))
    .toBeGreaterThan(0.95);
});

test("about: steps light one at a time and the bar stops under the pointer", async ({ page }) => {
  await open(page, "/about");
  for (const i of [2, 0]) {
    await page
      .locator(".ab-step")
      .nth(i)
      .evaluate((el) =>
        window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top - innerHeight * 0.4),
      );
    await expect(page.locator(".ab-step.is-lit")).toHaveCount(1);
    await expect(page.locator(".ab-step").nth(i)).toHaveClass(/is-lit/);
  }
  await page.locator(".ab-bar").evaluate((el) => el.scrollIntoView({ block: "center" }));
  const left = () =>
    page.locator(".ab-track").evaluate((el) => Math.round(el.getBoundingClientRect().left));
  const start = await left();
  await expect.poll(left).not.toBe(start);
  await page.locator(".ab-bar").hover();
  await expect
    .poll(async () => {
      const before = await left();
      await page.waitForTimeout(200);
      return before - (await left());
    })
    .toBe(0);
});

for (const route of ["/", "/case-studies", "/about", "/services", "/contact"]) {
  test(`${route} hides nothing with reduced motion`, async ({ browser }) => {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    await open(page, route);
    const hidden = await page
      .locator("[data-reveal], .n-rv > span, .n-capfade, .n-scene")
      .evaluateAll((els) =>
        els
          .filter((el) => {
            const { opacity, visibility, transform, clipPath } = getComputedStyle(el);
            const still = transform === "none" || transform === "matrix(1, 0, 0, 1, 0, 0)";
            return opacity !== "1" || visibility !== "visible" || !still || clipPath !== "none";
          })
          .map((el) => el.className),
      );
    expect(hidden).toEqual([]);
    await page.close();
  });
}
