import { expect, type Page, test } from "@playwright/test";

const open = async (page: Page, path: string) => {
  await page.goto(path);
  // The clock fills in once the page's scripts are running
  await expect(page.locator(".n-fclock")).toHaveText(/\d\d:\d\d/);
};

test("case studies filter by category", async ({ page }) => {
  await open(page, "/case-studies");
  await expect(page.locator(".cs-card")).toHaveCount(12);
  for (const [name, count] of [
    ["Identity", 4],
    ["Digital", 3],
    ["Campaigns", 3],
    ["Film", 2],
    ["All work", 12],
  ] as const) {
    await page.getByRole("button", { name }).click();
    await expect(page.getByRole("button", { name })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page.locator(".cs-card")).toHaveCount(count);
    await expect(page.locator(".cs-meter")).toHaveText(`${count} of 12 lit`);
  }
});

test("contact form asks for what is missing", async ({ page }) => {
  await open(page, "/contact");
  await page.getByRole("button", { name: "Switch it on" }).click();
  await expect(page.locator(".ct-error")).toHaveText(
    "Almost there. We just need your name, what you need help with and an email we can reply to.",
  );
  await expect(page.locator("[name=name]")).toBeFocused();
  await expect(page.locator("[name=name]")).toHaveAttribute("aria-invalid", "true");
});

test("contact form counts answers, confirms and starts over", async ({ page }) => {
  await open(page, "/contact");
  await page.locator("[name=name]").fill("Sam Reed");
  await page.getByRole("button", { name: "Film" }).click();
  await page.getByRole("button", { name: "Identity" }).click();
  await page.getByRole("button", { name: "$10k to $25k" }).click();
  await page.getByRole("button", { name: "Later this year" }).click();
  await expect(page.locator(".ct-meter")).toHaveText("4 of 5");
  await page.locator("[name=email]").fill("sam@");
  await expect(page.locator(".ct-meter")).toHaveText("4 of 5");
  await page.locator("[name=email]").fill("sam@example.com");
  await expect(page.locator(".ct-meter")).toHaveText("5 of 5");
  await expect(page.locator(".ct-form")).toHaveClass(/is-ready-send/);
  await page.locator("[name=email]").press("Enter");
  await expect(page.getByRole("heading", { name: "We're on it, Sam." })).toBeVisible();
  await expect(page.locator(".ct-donep")).toHaveText(
    "Identity, Film, around $10k to $25k, starting later this year. We'll write to sam@example.com within two working days.",
  );
  await page.getByRole("button", { name: "Send another" }).click();
  await expect(page.locator(".ct-meter")).toHaveText("0 of 5");
  await expect(page.locator("[name=name]")).toHaveValue("");
});

test("showreel plays, but waits behind controls with reduced motion", async ({ page, browser }) => {
  await open(page, "/");
  await page.locator(".n-reelvideo").scrollIntoViewIfNeeded();
  await expect(page.locator(".n-reelvideo")).not.toHaveJSProperty("preload", "auto");
  const still = await browser.newPage({ reducedMotion: "reduce" });
  await open(still, "/");
  await expect(still.locator(".n-reelvideo")).toHaveJSProperty("controls", true);
  await still.locator(".n-reelvideo").scrollIntoViewIfNeeded();
  await expect(still.locator(".n-reelvideo")).toHaveJSProperty("paused", true);
  await still.close();
});
