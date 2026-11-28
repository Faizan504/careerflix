import { expect, test } from "@playwright/test";

// Interaction tests run with reduced motion so scroll-reveal transitions never race the clicks.
// (Animation and live behaviour are covered with full motion in realtime.spec.ts.)
test.use({ reducedMotion: "reduce" });

test("demo form shows inline validation, then submits", async ({ page }) => {
  await page.goto("/request-demo/");
  await page.getByRole("button", { name: "Book my demo" }).click();
  await expect(page.locator("#name-error")).toHaveText("Please enter your name");
  await expect(page.locator("#email-error")).toHaveText("Please enter a valid email address");

  await page.getByLabel("Your name").fill("Test Person");
  await page.getByLabel("Phone").fill("+44 7700 900123");
  await page.getByLabel("Work email").fill("test@example.com");
  await page.getByLabel("Company").fill("Acme Studio");
  await page.locator("form").getByText("Assessments", { exact: true }).click();
  await page.getByLabel("What are you trying to solve?").fill("We hire 30 store managers a quarter.");
  await page.getByRole("button", { name: "Book my demo" }).click();
  await expect(page.getByRole("status")).toContainText("your demo request is in");
});

test("contact form preselects Enterprise from pricing and submits", async ({ page }) => {
  await page.goto("/contact/?topic=enterprise");
  await expect(page.getByLabel("I am interested in")).toHaveValue("Enterprise plan");
  await page.getByLabel("Full name").fill("Test Person");
  await page.getByLabel("Work email").fill("test@example.com");
  await page.getByLabel("Message").fill("Please tell me about enterprise limits.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("status")).toContainText("Message sent");
});

test.describe("/api/forms", () => {
  test("rejects invalid payloads with field errors", async ({ request }) => {
    const res = await request.post("/api/forms/", { data: { type: "demo", name: "A", email: "bad", phone: "x", company: "", message: "hi" } });
    expect(res.status()).toBe(422);
    const body = await res.json();
    expect(Object.keys(body.errors)).toEqual(expect.arrayContaining(["name", "email", "phone", "company", "message"]));
  });

  test("silently accepts honeypot submissions without forwarding", async ({ request }) => {
    const res = await request.post("/api/forms/", { data: { type: "contact", name: "Bot Bot", email: "b@b.co", message: "spam spam spam", website: "http://spam" } });
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  test("accepts a valid contact inquiry", async ({ request }) => {
    const res = await request.post("/api/forms/", { data: { type: "contact", name: "Real Person", email: "real@example.com", message: "Hello there, a real question." } });
    expect(res.status()).toBe(200);
    expect((await res.json()).ok).toBe(true);
  });
});

