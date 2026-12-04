import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const FINAL_DIR = path.resolve(process.cwd(), "artifacts/final-review");
fs.mkdirSync(FINAL_DIR, { recursive: true });

const PUBLIC_ROUTES = [
  { slug: "home", path: "/" },
  { slug: "hair", path: "/hair" },
  { slug: "skin", path: "/skin" },
  { slug: "makeup", path: "/makeup" },
  { slug: "nails", path: "/nails" },
  { slug: "bridal", path: "/bridal" },
  { slug: "collections", path: "/collections" },
  { slug: "academy", path: "/academy" },
  { slug: "our-work", path: "/our-work" },
  { slug: "about", path: "/about" },
  { slug: "reviews", path: "/reviews" },
  { slug: "offers", path: "/offers" },
  { slug: "contact", path: "/contact" },
];

test.describe("ÉLEVÉ Full-Project E2E, Accessibility, Security & Performance", () => {
  test("all 13 public pages render cleanly, SEO endpoints work, and screenshots captured", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    for (const route of PUBLIC_ROUTES) {
      const consoleErrors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });

      const res = await page.goto(route.path, { waitUntil: "networkidle" });
      expect(res?.status()).toBe(200);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("h1").first()).toBeVisible();

      const overflow = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        iw: window.innerWidth,
      }));
      expect(overflow.sw).toBeLessThanOrEqual(overflow.iw);
      expect(consoleErrors).toEqual([]);

      await page.screenshot({
        path: path.join(FINAL_DIR, `page-${route.slug}-1440.png`),
        fullPage: false,
      });
    }

    // Check sitemap.xml and robots.txt
    const sitemapRes = await page.goto("/sitemap.xml");
    expect(sitemapRes?.status()).toBe(200);
    const robotsRes = await page.goto("/robots.txt");
    expect(robotsRes?.status()).toBe(200);
  });

  test("WebGL ChampagneSilkCanvas mounts on desktop only and respects reduced-motion", async ({
    browser,
  }) => {
    // Desktop with normal motion -> WebGL canvas container mounts
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const desktopPage = await desktopCtx.newPage();
    await desktopPage.goto("/", { waitUntil: "networkidle" });
    await expect(
      desktopPage.getByTestId("champagne-silk-webgl")
    ).toBeAttached();
    await desktopCtx.close();

    // Mobile -> WebGL canvas does NOT mount
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
    });
    const mobilePage = await mobileCtx.newPage();
    await mobilePage.goto("/", { waitUntil: "networkidle" });
    await expect(
      mobilePage.getByTestId("champagne-silk-webgl")
    ).toHaveCount(0);
    await mobileCtx.close();

    // Desktop with reduced motion -> WebGL canvas still renders gracefully without animation loop
    const reducedCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const reducedPage = await reducedCtx.newPage();
    await reducedPage.goto("/", { waitUntil: "networkidle" });
    await expect(reducedPage.locator("h1")).toBeVisible();
    await reducedCtx.close();
  });

  test("WCAG AA automated accessibility audit across key pages", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const auditResults: Record<string, { violations: number; details: unknown[] }> =
      {};

    for (const url of [
      "/",
      "/hair",
      "/bridal",
      "/our-work",
      "/reviews",
      "/contact",
      "/admin/login",
    ]) {
      await page.goto(url, { waitUntil: "networkidle" });
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa"])
        .analyze();
      auditResults[url] = {
        violations: results.violations.length,
        details: results.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          nodes: v.nodes.length,
        })),
      };
      expect(
        results.violations,
        `Accessibility violations on ${url}`
      ).toEqual([]);
    }

    fs.writeFileSync(
      path.join(FINAL_DIR, "accessibility-report.json"),
      JSON.stringify(auditResults, null, 2)
    );
  });

  test("admin auth boundary, login, photo upload/optimization, CMS CRUD & cleanup", async ({
    page,
    request,
  }) => {
    // 1. Unauthenticated API access must return 401
    const unauthApi = await request.get("/api/admin/cms");
    expect(unauthApi.status()).toBe(401);

    // 2. Unauthenticated /admin redirects to /admin/login
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login$/);

    // 3. Invalid login fails with 401
    await page.fill("#admin-password", "wrong-passphrase");
    await page.getByRole("button", { name: "Sign In" }).click();
    await expect(page.getByRole("alert")).toBeVisible();

    // 4. Valid login succeeds and loads /admin
    await page.fill("#admin-password", "eleve-owner-local");
    await page.getByRole("button", { name: "Sign In" }).click();
    await expect(page).toHaveURL(/\/admin$/, { timeout: 10000 });
    await expect(
      page.getByRole("heading", { name: "Salon Content Manager" })
    ).toBeVisible();

    await page.screenshot({
      path: path.join(FINAL_DIR, "admin-dashboard.png"),
      fullPage: false,
    });

    // 5. Upload test photo via Photo Studio -> verify on /our-work -> clean up
    await page.getByRole("button", { name: "Photo Studio" }).click();
    await page
      .locator('input[type="file"]')
      .setInputFiles(
        path.resolve(process.cwd(), "public/images/services/hair-editorial.webp")
      );
    await page.getByPlaceholder("e.g. Soft Bridal Updo").fill("E2E Test Studio Look");
    await page
      .getByRole("button", { name: /Optimize & Save Photograph/i })
      .click();
    await expect(page.getByRole("status")).toContainText("saved to portfolio", {
      timeout: 10000,
    });

    // Verify it appears on /our-work
    await page.goto("/our-work", { waitUntil: "networkidle" });
    await expect(page.getByText("E2E Test Studio Look")).toBeVisible();

    // Clean up test item via Portfolio tab
    await page.goto("/admin", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /Portfolio \(/i }).click();
    await page.getByRole("button", { name: "Delete photograph" }).first().click();
    await expect(page.getByRole("status")).toContainText("Photograph removed");

    // 6. Security: spoofed non-image upload must be rejected (400) via magic-byte check
    const badUpload = await page.request.post("/api/admin/upload", {
      multipart: {
        file: {
          name: "spoof.jpg",
          mimeType: "image/jpeg",
          buffer: Buffer.from("not-a-real-jpeg-file"),
        },
      },
    });
    expect(badUpload.status()).toBe(400);

    // 7. Security: javascript: URL must be sanitized to null on business update
    const xssRes = await page.request.post("/api/admin/cms", {
      data: {
        action: "updateBusiness",
        payload: { googleReviewUrl: "javascript:alert(1)" },
      },
    });
    expect(xssRes.status()).toBe(200);
    const xssJson = (await xssRes.json()) as {
      business: { googleReviewUrl: string | null };
    };
    expect(xssJson.business.googleReviewUrl).toBeNull();

    // 8. Security: logout invalidates session token
    await page.getByRole("button", { name: "Sign Out" }).click();
    await expect(page).toHaveURL(/\/admin\/login$/);
    const afterLogout = await page.request.get("/api/admin/cms");
    expect(afterLogout.status()).toBe(401);

    // 9. Test privacy-safe analytics endpoint
    const analyticsRes = await request.post("/api/analytics", {
      data: { eventType: "tel_click", pagePath: "/" },
    });
    expect(analyticsRes.status()).toBe(200);
  });

  test("laboratory performance timing measurement (390px & 1440px)", async ({
    page,
  }) => {
    const metrics: Record<string, unknown> = {};

    for (const vp of [
      { label: "mobile-390", width: 390, height: 844 },
      { label: "desktop-1440", width: 1440, height: 900 },
    ]) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "load" });
      await page.waitForTimeout(400);

      const timing = await page.evaluate(() => {
        const nav = performance.getEntriesByType(
          "navigation"
        )[0] as PerformanceNavigationTiming | undefined;
        const paints = performance.getEntriesByType("paint");
        const fcp = paints.find((p) => p.name === "first-contentful-paint");
        return {
          domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
          loadEventMs: nav ? Math.round(nav.loadEventEnd) : null,
          fcpMs: fcp ? Math.round(fcp.startTime) : null,
          transferSizeKb: nav
            ? Number((nav.transferSize / 1024).toFixed(1))
            : null,
        };
      });
      metrics[vp.label] = timing;
    }

    fs.writeFileSync(
      path.join(FINAL_DIR, "performance-report.json"),
      JSON.stringify(metrics, null, 2)
    );
  });
});
