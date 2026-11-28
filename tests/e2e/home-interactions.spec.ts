import { expect, test } from "@playwright/test";

// Interaction tests run with reduced motion so scroll-reveal transitions never race the clicks.
// (Animation and live behaviour are covered with full motion in realtime.spec.ts.)
test.use({ reducedMotion: "reduce" });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("platform tabs switch module, have no visible scrollbar and support arrow keys", async ({ page }) => {
  const section = page.locator("#modules");
  await section.scrollIntoViewIfNeeded();
  const list = section.getByRole("tablist", { name: "Modules" });
  // the strip hides its scrollbar (no grey bar under the tabs)
  expect(await list.evaluate((el) => getComputedStyle(el).scrollbarWidth)).toBe("none");
  expect(await list.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();

  const titles: Record<string, string> = {
    Interviews: "Screen a hundred people",
    Assessments: "Find out who can actually do the work",
    "Job Forms": "Collect the right details the first time",
    "Resume Analyser": "Read the whole pile",
    "Resume Editor": "Send a CV that looks like it came from you",
  };
  for (const [tab, title] of Object.entries(titles)) {
    await list.getByRole("tab", { name: tab }).click();
    await expect(list.getByRole("tab", { name: tab })).toHaveAttribute("aria-selected", "true");
    await expect(section.getByRole("tabpanel")).toContainText(title);
  }
  await list.getByRole("tab", { name: "Resume Editor" }).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(list.getByRole("tab", { name: "Resume Analyser" })).toHaveAttribute("aria-selected", "true");
});

test("platform tabs autoplay to the next module while visible", async ({ page }) => {
  const section = page.locator("#modules");
  await section.getByRole("heading", { name: /Five tools/ }).scrollIntoViewIfNeeded();
  await page.mouse.move(2, 2);
  await expect(section.getByRole("tab", { name: "Assessments" })).toHaveAttribute("aria-selected", "true", { timeout: 15_000 });
});

test("audience tabs expand the chosen audience", async ({ page }) => {
  const s = page.locator("#solutions");
  await s.getByRole("tab", { name: "Recruitment agencies" }).click();
  await expect(s.getByRole("tab", { name: "Recruitment agencies" })).toHaveAttribute("aria-selected", "true");
  await expect(s.getByText("Screen for every client at once")).toBeVisible();
  await expect(s.getByText("Client · Northwind Retail")).toBeVisible();
});

test("candidate record tabs and pause control", async ({ page }) => {
  const s = page.locator("#features");
  await s.scrollIntoViewIfNeeded();
  await s.getByRole("tab", { name: "Key info" }).click();
  await expect(s.getByRole("heading", { name: "Key information, extracted" })).toBeVisible();
  await s.getByRole("button", { name: "Pause the walkthrough" }).click();
  await expect(s.getByRole("button", { name: "Play the walkthrough" })).toBeVisible();
});

test.describe("Make it yours studio", () => {
  test("branding: colour, logo upload, video toggle", async ({ page }) => {
    const settings = page.getByRole("tablist", { name: "Settings" });
    await settings.scrollIntoViewIfNeeded();
    await page.getByRole("radio", { name: "Harbour" }).click();
    await expect(page.getByRole("radio", { name: "Harbour" })).toHaveAttribute("aria-checked", "true");
    await expect(page.getByText("Start interview").last()).toHaveCSS("background-color", "rgb(37, 99, 235)");

    await page.getByLabel("Upload a logo").setInputFiles({ name: "my-logo.png", mimeType: "image/png", buffer: Buffer.from("89504E470D0A1A0A0000000D49484452000000010000000108060000001F15C4890000000D4944415478DA6364F8FF1F0005FE02FEA7D6A5A20000000049454E44AE426082", "hex") });
    await expect(page.getByText("my-logo.png")).toBeVisible();

    await page.getByRole("switch", { name: "Intro and farewell videos" }).click();
    await expect(page.getByRole("switch", { name: "Intro and farewell videos" })).toHaveAttribute("aria-checked", "false");
    await page.getByRole("switch", { name: "Branded email templates" }).click();
    await expect(page.getByText("Your invite email used the default CareerFlix template")).toBeVisible();
  });

  test("team: invite validation, invite, role change updates permissions", async ({ page }) => {
    await page.getByRole("tab", { name: "Team & permissions" }).click();
    await page.getByLabel("Invite by email").fill("not-an-email");
    await page.getByRole("button", { name: "Invite" }).click();
    await expect(page.locator("#studio-panel-team").getByRole("alert")).toHaveText("Enter a valid work email");
    await page.getByLabel("Invite by email").fill("priya.shah@acme.studio");
    await page.getByRole("button", { name: "Invite" }).click();
    await expect(page.getByText("priya.shah@acme.studio")).toBeVisible();
    await expect(page.getByText("4 of 5 seats used")).toBeVisible();

    await page.getByLabel("Role for Tom Becker").selectOption("Viewer");
    await expect(page.getByLabel("Create Interviews")).not.toBeChecked();
    await page.getByLabel("Role for Tom Becker").selectOption("Admin");
    await expect(page.getByLabel("Delete Reports")).toBeChecked();
  });

  test("data: signed test webhook, API key reveal and CSV export", async ({ page }) => {
    await page.getByRole("tab", { name: "Data & integrations" }).click();
    await page.getByLabel("Endpoint URL").fill("http://insecure.example.com");
    await page.getByRole("button", { name: "Send test event" }).click();
    await expect(page.locator("#studio-panel-data").getByRole("alert")).toContainText("https://");
    await page.getByLabel("Endpoint URL").fill("https://hooks.example.com/careerflix");
    await page.getByRole("button", { name: "Send test event" }).click();
    const delivery = page.locator("li", { hasText: "interview.completed" }).first();
    await expect(delivery).toContainText("200");
    await delivery.locator("summary").click();
    await expect(delivery).toContainText(/X-CareerFlix-Signature: t=\d+,v1=[0-9a-f]{64}/);

    await page.getByLabel("One-time code").fill("123456");
    await page.getByRole("button", { name: "Reveal" }).click();
    await expect(page.getByText(/^cfx_live_[a-z0-9]{20,}$/)).toBeVisible();

    const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Candidates (CSV)" }).click()]);
    expect(download.suggestedFilename()).toBe("careerflix-candidates.csv");
  });
});

test("pricing toggle switches to yearly prices and compare table opens", async ({ page }) => {
  const s = page.locator("#pricing");
  await s.scrollIntoViewIfNeeded();
  const pro = s.locator("article").filter({ has: page.getByRole("heading", { name: "Professional", exact: true }) });
  await expect(pro).toContainText("$79");
  await s.getByRole("button", { name: /Yearly/ }).click();
  await expect(pro).toContainText("$66");
  await expect(pro).toContainText("Billed $790 yearly");
  await s.getByText("Compare every limit, plan by plan").click();
  await expect(s.getByRole("table")).toBeVisible();
});

test("FAQ accordion opens answers", async ({ page }) => {
  const faq = page.locator("#faq");
  await faq.getByRole("button", { name: "Can I message candidates on WhatsApp?" }).click();
  await expect(faq.getByText(/WhatsApp campaigns and AI agents are part of the Premium AI/)).toBeVisible();
});

test("CTA role input rewrites the credits reel and the trial link", async ({ page }) => {
  await page.getByLabel("What are you hiring for?").fill("Nurse");
  await expect(page.getByText("Your next Nurse").first()).toBeAttached();
  await expect(page.getByRole("link", { name: "Start a free trial" })).toHaveAttribute("href", /role=Nurse/);
});

test("Watch the tour opens the product video", async ({ page }) => {
  await page.getByRole("button", { name: "Watch the tour" }).first().click();
  const dlg = page.getByRole("dialog", { name: "CareerFlix product tour video" });
  await expect(dlg).toBeVisible();
  await expect(dlg.locator("video source").first()).toHaveAttribute("src", /careerflix-tour/);
  await dlg.getByRole("button", { name: "Close video" }).click();
  await expect(dlg).toBeHidden();
});
