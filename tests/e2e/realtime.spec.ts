import { expect, test } from "@playwright/test";

test("“Happening now” receives new live events", async ({ page }) => {
  await page.goto("/");
  const ticker = page.getByText("Happening now").locator("..");
  await expect(ticker.getByText("just now").first()).toBeVisible({ timeout: 10_000 });
});

test("hero product tour plays and pauses on hover", async ({ page }) => {
  await page.goto("/");
  await page.mouse.move(2, 2);
  const tour = page.getByRole("figure", { name: /CareerFlix product tour/ });
  const typedAt = async () => (await tour.locator('[data-t="f2"]').textContent()) ?? "";
  await expect.poll(typedAt, { timeout: 10_000 }).toContain("lian.chen@mail.com");
  // hovering pauses the scene
  await tour.hover();
  const snapshot = await tour.innerText();
  await page.waitForTimeout(1500);
  expect(await tour.innerText()).toBe(snapshot);
});

test("result counters count up when scrolled into view", async ({ page }) => {
  await page.goto("/");
  const stat = page.locator("#results-title").locator("..").locator("dd span[aria-hidden=true]").first();
  await stat.scrollIntoViewIfNeeded();
  await expect.poll(async () => (await stat.textContent())?.trim(), { timeout: 5000 }).toBe("62%");
});

test("module scenes update their live numbers", async ({ page }) => {
  await page.goto("/ai-resume-screening-software/");
  await page.mouse.move(2, 2);
  const scene = page.getByRole("figure", { name: /Bulk Resume Analyzer in CareerFlix/ });
  const progress = async () => Number((await scene.getByText(/\d+ \/ 50/).textContent())?.split("/")[0]);
  const first = await progress();
  await expect.poll(progress, { timeout: 8000 }).toBeGreaterThan(first);
});
