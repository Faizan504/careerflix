import { expect, test } from "@playwright/test";

const pages: [string, RegExp][] = [
  ["/", /Candidate Screening & Hiring Software/],
  ["/platform/", /CareerFlix Products/],
  ["/one-way-video-interview-software/", /One Way Video Interview Software/],
  ["/skills-assessment-software/", /Skills Assessment Software/],
  ["/talent-pool-software/", /Talent Pool Software/],
  ["/whatsapp-recruitment/", /WhatsApp Recruitment/],
  ["/ai-resume-screening-software/", /AI Resume Screening/],
  ["/recruitment-resume-editor/", /Resume Editor for Recruiters/],
  ["/ai-recruitment-software/", /AI Recruitment Software/],
  ["/job-application-form-software/", /Job Application Form Software/],
  ["/hiring-solutions/", /CareerFlix Solutions/],
  ["/plans-and-pricing/", /CareerFlix Pricing/],
  ["/request-demo/", /Request a Demo/],
  ["/contact/", /Contact CareerFlix/],
  ["/faq/", /Frequently Asked Questions/],
  ["/security/", /Security and Candidate Data/],
  ["/recruitment-integrations-webhooks/", /Integrations and Webhooks/],
  ["/about-careerflix/", /About CareerFlix/],
  ["/privacy-policy/", /Privacy Policy/],
  ["/terms-and-conditions/", /Terms of Service/],
];

for (const [path, title] of pages) {
  test(`${path} renders with title, one h1, canonical and no errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(title);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path.replace(/\//g, "\\/")}$`));
    await expect(page.locator("meta[name=description]")).toHaveAttribute("content", /.{40,}/);
    await page.waitForLoadState("networkidle");
    expect(errors, errors.join("\n")).toEqual([]);
  });
}

test("unknown URLs return the 404 page", async ({ page }) => {
  const res = await page.goto("/does-not-exist/");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: /didn’t make the shortlist/ })).toBeVisible();
});

test("legacy short URLs redirect", async ({ page }) => {
  await page.goto("/pricing");
  await expect(page).toHaveURL(/\/plans-and-pricing\/$/);
});

test("sitemap and robots are generated", async ({ request }) => {
  const sm = await request.get("/sitemap.xml");
  expect(sm.ok()).toBeTruthy();
  const xml = await sm.text();
  for (const [p] of pages) expect(xml).toContain(p === "/" ? "<loc>https://careerflix.com/</loc>" : p);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /api/");
});

test("header navigation reaches product pages", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Product" }).click();
  await page.getByRole("link", { name: /^Talent Pool/ }).first().click();
  await expect(page).toHaveURL(/talent-pool-software/);
  await expect(page.locator("h1")).toContainText("talent pool");
});
