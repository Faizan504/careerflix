import { expect, test } from "@playwright/test";

for (const path of ["/", "/platform/", "/plans-and-pricing/", "/one-way-video-interview-software/", "/hiring-solutions/", "/contact/"]) {
  test(`${path} has no horizontal overflow on a phone`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("mobile menu opens and navigates", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "Assessments" }).first().click();
  await expect(page).toHaveURL(/skills-assessment-software/);
});

test("platform tabs can be stepped with arrow buttons on a phone", async ({ page }) => {
  await page.goto("/");
  const s = page.locator("#modules");
  await s.getByRole("button", { name: "Next module" }).click();
  await expect(s.getByRole("tab", { name: "Assessments" })).toHaveAttribute("aria-selected", "true");
});
