import { expect, type Page, test } from "@playwright/test";

const INBOX = "http://localhost:3101";

const fillIn = async (page: Page, name: string, email: string) => {
  await page.goto("/contact");
  await expect(page.locator(".n-fclock")).toHaveText(/\d\d:\d\d/);
  await page.locator("[name=name]").fill(name);
  await page.getByRole("button", { name: "Film" }).click();
  await page.locator("[name=email]").fill(email);
  await page.locator("[name=msg]").fill("Two lines\nabout it");
};
const inboxFor = async (page: Page, name: string) => {
  const emails: { subject: string }[] = await (await page.request.get(INBOX)).json();
  return emails.filter(({ subject }) => subject === `New project: ${name}`);
};

test("a message reaches the studio, ready to reply to", async ({ page, browserName }) => {
  const name = `Sam ${browserName} ${Date.now()}`;
  await fillIn(page, name, "sam@example.com");
  await page.getByRole("button", { name: "Switch it on" }).click();
  await expect(page.getByRole("heading", { name: "We're on it, Sam." })).toBeVisible();
  expect(await inboxFor(page, name)).toEqual([
    {
      from: "NOIR <website@example.com>",
      to: ["studio@example.com"],
      reply_to: "sam@example.com",
      subject: `New project: ${name}`,
      text: `Name: ${name}\nEmail: sam@example.com\nNeeds: Film\nBudget: Not given\nStart: Not given\n\nTwo lines\nabout it`,
    },
  ]);
});

test("a message that can't be sent says so and keeps the answers", async ({ page }) => {
  await fillIn(page, "Refuse", "sam@example.com");
  const send = page.getByRole("button", { name: "Switch it on" });
  await send.click();
  await expect(page.locator(".ct-error")).toContainText("That didn't go through.");
  await expect(page.locator("[name=msg]")).toHaveValue("Two lines\nabout it");
  await expect(page.locator(".ct-done")).toHaveCount(0);
  // Works again once the problem is gone
  await page.locator("[name=name]").fill("Sam");
  await send.click();
  await expect(page.getByRole("heading", { name: "We're on it, Sam." })).toBeVisible();
});

test("the server turns down an address it can't write to", async ({ page }) => {
  await fillIn(page, "Sam", "sam@-example..com");
  await page.getByRole("button", { name: "Switch it on" }).click();
  await expect(page.locator(".ct-error")).toContainText("That email doesn't look right.");
  await expect(page.locator("[name=email]")).toBeFocused();
});

test("a bot that fills in the hidden field sends nothing", async ({ page, browserName }) => {
  const name = `Bot ${browserName} ${Date.now()}`;
  await fillIn(page, name, "bot@example.com");
  await page
    .locator("[name=website]")
    .evaluate((el: HTMLInputElement) => (el.value = "https://spam.example"));
  await page.getByRole("button", { name: "Switch it on" }).click();
  await expect(page.locator(".ct-done")).toBeVisible();
  expect(await inboxFor(page, name)).toEqual([]);
});

test("an unknown address shows the 404 page, with ways back", async ({ page }) => {
  const res = await page.goto("/nothing-here");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("Nothing lit here.");
  await page.locator("main").getByRole("link", { name: "Back to home" }).click();
  await expect(page).toHaveURL("/");
});

test("every page has its own title, description, address and sharing image", async ({ page }) => {
  const seen = new Set<string>();
  for (const path of ["/", "/case-studies", "/about", "/services", "/contact"]) {
    await page.goto(path);
    const meta = (key: string) =>
      page.locator(`meta[name="${key}"], meta[property="${key}"]`).getAttribute("content");
    seen.add((await page.title()) + (await meta("description")));
    const canonical = await page.locator("link[rel=canonical]").getAttribute("href");
    expect(new URL(canonical ?? "").pathname).toBe(path);
    expect(await meta("og:title")).toBe(await page.title());
    const image = new URL((await meta("og:image")) ?? "").pathname;
    expect((await page.request.get(image)).ok()).toBe(true);
  }
  expect(seen.size).toBe(5);
  expect(await (await page.request.get("/sitemap.xml")).text()).toContain("/case-studies</loc>");
  expect((await page.request.get("/robots.txt")).ok()).toBe(true);
});
