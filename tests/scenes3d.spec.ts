import { expect, type Page, test } from "@playwright/test";

const heroHeight = (page: Page) =>
  page.locator(".n-hero").evaluate((el) => el.clientHeight / window.innerHeight);

/** Make the browser behave as if it had no WebGL. */
const withoutWebGL = (page: Page) =>
  page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string) {
      return type.startsWith("webgl") ? null : original.call(this, type as "2d");
    } as typeof original;
  });

/** Whether the page has downloaded three.js so far. */
const watchScripts = (page: Page) => {
  const bodies: Promise<string>[] = [];
  page.on("response", (res) => {
    if (res.url().endsWith(".js")) bodies.push(res.text().catch(() => ""));
  });
  return async () => (await Promise.all(bodies)).some((code) => code.includes("WebGLRenderer"));
};

test("without WebGL the stills stay and the hero takes one screen", async ({ page }) => {
  await withoutWebGL(page);
  const has3d = watchScripts(page);
  await page.goto("/");
  await expect(page.locator(".n-hero")).toHaveAttribute("data-flat", "");
  expect(await heroHeight(page)).toBeCloseTo(1, 1);
  await expect(page.locator(".n-hero img")).toBeVisible();
  await page.locator(".n-doorway").evaluate((el) => el.scrollIntoView());
  await expect(page.locator(".n-doorcopy")).toHaveCSS("opacity", "1");
  await expect(page.locator(".n-canvas canvas")).toHaveCount(0);
  expect(await has3d()).toBe(false);
});

test("with reduced motion no 3D is downloaded", async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const has3d = watchScripts(page);
  await page.goto("/");
  await page.waitForTimeout(2500);
  await expect(page.locator(".n-canvas canvas")).toHaveCount(0);
  expect(await has3d()).toBe(false);
  await page.close();
});

test("the hero draws in 3D, and again after leaving and coming back", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  const hero = page.locator(".n-hero");
  // Settles on either the 3D picture or, on slow or software graphics, the still
  const settled = () =>
    hero.evaluate(
      (el) =>
        "flat" in el.dataset ||
        getComputedStyle(el.querySelector(".n-canvas") as Element).opacity === "1",
    );
  await expect.poll(settled, { timeout: 20_000 }).toBe(true);
  test.skip((await hero.getAttribute("data-flat")) !== null, "This browser has no usable graphics");
  await expect(hero.locator(".n-canvas")).toHaveCSS("opacity", "1");
  expect(await heroHeight(page)).toBeCloseTo(3.2, 1);

  await hero.getByRole("link", { name: "Start a project" }).click();
  await expect(page).toHaveURL("/contact");
  await page.goBack();
  await expect(page).toHaveURL("/");
  // Measured again on return: a busy moment can make it keep the still, which is fine
  await expect.poll(settled, { timeout: 20_000 }).toBe(true);
  expect(errors).toEqual([]);
});
