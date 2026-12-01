import { expect, test } from "@playwright/test";

test("hero dashboard becomes a working demo: invite, bulk upload, shortlist", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Try it yourself" }).click();
  const demo = page.getByRole("figure", { name: /demo dashboard/ });
  await expect(demo).toBeVisible();

  // validation, then a valid invite lands in the list
  await demo.getByRole("button", { name: "Send invitation" }).click();
  await expect(demo.getByText("Enter a valid email")).toBeVisible();
  const inputs = demo.locator("form input:not([type=file])");
  await inputs.nth(0).fill("Sam");
  await inputs.nth(1).fill("Taylor");
  await inputs.nth(2).fill("sam.taylor@mail.com");
  await inputs.nth(4).fill("+44 7700 900111");
  await demo.getByRole("button", { name: "Send invitation" }).click();
  await expect(demo.getByText("Sam Taylor")).toBeVisible();
  await expect(demo.getByRole("tab", { name: /Invites/ })).toContainText("9");

  // sample spreadsheet adds 42 invites
  await demo.getByRole("button", { name: "Try sample file" }).click();
  await expect(demo.getByRole("tab", { name: /Invites/ })).toContainText("51", { timeout: 5000 });

  // shortlisting moves a candidate between tabs
  await demo.getByRole("tab", { name: /To Evaluate/ }).click();
  await demo.getByRole("button", { name: "Shortlist Lian" }).click();
  await expect(demo.getByRole("tab", { name: /Shortlisted/ })).toContainText("2");

  // sidebar navigation reaches the live dashboard
  await demo.getByRole("button", { name: "Dashboard" }).click();
  await expect(demo.getByText("Live activity")).toBeVisible();
  await expect(demo.getByText("Lian Chen moved to Shortlisted")).toBeVisible();

  await page.getByRole("button", { name: "Replay tour" }).click();
  await expect(page.getByRole("figure", { name: /product tour/ })).toBeVisible();
});
