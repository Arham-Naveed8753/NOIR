import { expect, type Page, test } from "@playwright/test";

const open = async (page: Page, path: string) => {
  await page.goto(path);
  // The clock fills in once the page's scripts are running
  await expect(page.locator(".n-fclock")).toHaveText(/\d\d:\d\d/, { timeout: 15_000 });
};
const title = (page: Page) => page.getByRole("heading", { level: 1 });

test("case study cards and home buttons open their project pages", async ({ page }) => {
  await open(page, "/case-studies");
  await page.getByRole("link", { name: /Pocket light/ }).click();
  await expect(page).toHaveURL("/work/pocket-light");
  await expect(title(page)).toHaveText("Pocket light");
  await expect(page).toHaveTitle("Pocket light | NOIR®");

  await open(page, "/");
  // Out of sight until each scene opens, so found by their place rather than their role
  const buttons = page.locator(".n-proj a.nr-btn");
  await expect(buttons).toHaveCount(4);
  expect(await buttons.evaluateAll((links) => links.map((a) => a.getAttribute("href")))).toEqual([
    "/work/after-hours",
    "/work/side-b",
    "/work/five-floors-down",
    "/work/the-empty-chair",
  ]);
});

test("previous, next and the arrow keys wrap around the twelve projects", async ({ page }) => {
  await open(page, "/work/carry-out");
  await expect(page.locator(".pj-num")).toHaveText("12 / 12Identity");
  await page.getByRole("link", { name: /^Next project/ }).click();
  // The page covers in black before it moves on
  await expect(page.locator(".pj-root")).toHaveClass(/pj-leaving/);
  expect(page.url()).toMatch(/\/work\/carry-out$/);
  await expect(page).toHaveURL("/work/after-hours");
  await expect(title(page)).toHaveText("After hours");
  expect(await page.evaluate(() => window.scrollY)).toBeLessThan(5);

  await page.keyboard.press("ArrowLeft");
  await expect(page).toHaveURL("/work/carry-out");
  await expect(title(page)).toHaveText("Carry out");
  await page.getByRole("link", { name: "Previous: Building blocks" }).click();
  await expect(page).toHaveURL("/work/building-blocks");
  await expect(title(page)).toHaveText("Building blocks");
  await page.keyboard.press("ArrowRight");
  await expect(page).toHaveURL("/work/carry-out");
});

test("copy link and the palette confirm in a toast", async ({ page, context, browserName }) => {
  if (browserName === "chromium") await context.grantPermissions(["clipboard-write"]);
  await open(page, "/work/after-hours");
  await page.getByRole("button", { name: "Copy link" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText(/Link copied|\/work\/after-hours/);
  await page.getByRole("button", { name: "Copy colour Accent #FF4D97" }).click();
  await expect(page.getByRole("status")).toContainText("#FF4D97");
});

test("the detail viewer is a modal that keys can drive", async ({ page }) => {
  await open(page, "/work/side-b");
  const second = page.getByRole("button", { name: "Open detail 2 of 3 full screen" });
  await second.click();
  const viewer = page.getByRole("dialog", { name: "Detail viewer" });
  await expect(viewer).toBeVisible();
  await expect(viewer.getByRole("button", { name: "Close" })).toBeFocused();
  await expect(viewer.locator("figcaption")).toHaveText("Detail 2 / 3, Side B");
  await page.keyboard.press("ArrowRight");
  await expect(viewer.locator("figcaption")).toHaveText("Detail 3 / 3, Side B");
  await page.keyboard.press("ArrowRight");
  await expect(viewer.locator("figcaption")).toHaveText("Detail 1 / 3, Side B");
  // The arrows move details, not projects
  await expect(page).toHaveURL("/work/side-b");
  await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(second).toBeFocused();
  await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
});

test("lights off and on works from the keyboard", async ({ page }) => {
  await open(page, "/work/doorway");
  const slider = page.getByRole("slider", { name: "Lights off or on: move to compare" });
  await slider.focus();
  // Focus stops the sweep it plays on arrival, wherever it had got to
  const from = Number(await slider.inputValue());
  for (let i = 0; i < 5; i++) await page.keyboard.press("ArrowLeft");
  await expect(slider).toHaveValue(String(from - 5));
  const lit = 100 - (from - 5);
  await expect(page.locator(".pj-baoff")).toHaveAttribute(
    "style",
    new RegExp(`inset\\(0(px)? ${lit}% `),
  );
  await expect(page).toHaveURL("/work/doorway");
});

test("with reduced motion everything shows finished and moves are instant", async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await open(page, "/work/five-floors-down");
  await expect(page.locator(".pj-heroblind i").first()).toHaveCSS(
    "transform",
    "matrix(1, 0, 0, 0, 0, 0)",
  );
  await expect(page.locator(".pj-qw").last()).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(page.locator(".pj-st h3").last()).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(page.locator(".pj-sv").first()).toHaveText("+62%");
  await page.keyboard.press("ArrowRight");
  await expect(page).toHaveURL("/work/the-empty-chair");
  await page.close();
});

test("an unknown project is a 404 and every project is in the sitemap", async ({ page }) => {
  expect((await page.goto("/work/nothing"))?.status()).toBe(404);
  const sitemap = await (await page.request.get("/sitemap.xml")).text();
  expect(sitemap.match(/\/work\//g)).toHaveLength(12);
});
