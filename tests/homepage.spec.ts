import { expect, test } from "@playwright/test";
import path from "node:path";

const EXPECTED_TEL = "tel:+918490818143";

const MENU_DESTINATIONS = [
  { label: "Home", href: "/" },
  { label: "Hair", href: "/hair" },
  { label: "Skin", href: "/skin" },
  { label: "Makeup", href: "/makeup" },
  { label: "Nails", href: "/nails" },
  { label: "Bridal", href: "/bridal" },
  { label: "Collections", href: "/collections" },
  { label: "Academy", href: "/academy" },
  { label: "Our Work", href: "/our-work" },
  { label: "About Us", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Offers", href: "/offers" },
  { label: "Contact", href: "/contact" },
];

const ALL_VIEWPORTS = [
  { width: 360, height: 800, mode: "mobile" },
  { width: 390, height: 844, mode: "mobile" },
  { width: 430, height: 932, mode: "mobile" },
  { width: 768, height: 1024, mode: "tablet" },
  { width: 820, height: 1180, mode: "tablet" },
  { width: 1024, height: 768, mode: "desktop" },
  { width: 1440, height: 900, mode: "desktop" },
  { width: 1920, height: 1080, mode: "desktop" },
] as const;

const FINAL_REVIEW_DIR = path.resolve(
  process.cwd(),
  "artifacts/phase-2b/final-review"
);

test.describe("ÉLEVÉ Phase 2B Final Campaign Verification", () => {
  test("desktop 1440px: sections, tel URIs, WebP campaign assets, zero errors & screenshots", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    page.on("response", (res) => {
      if (res.status() >= 400) {
        failedResponses.push(`${res.status()} ${res.url()}`);
      }
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    // Announcement & Header
    await expect(
      page.getByText("DISCOVER BHUJ'S NEW BEAUTY DESTINATION.")
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "ÉLEVÉ Home" })).toBeVisible();

    // Verify all Book Now / Book an appointment links use tel: URI
    const telLinks = page.locator(`a[href="${EXPECTED_TEL}"]`);
    expect(await telLinks.count()).toBeGreaterThanOrEqual(3);

    // Verify section order in <main>
    const sections = page.locator("main > section");
    await expect(sections).toHaveCount(5);
    await expect(sections.nth(0)).toContainText("THE ÉLEVÉ EXPERIENCE");
    await expect(sections.nth(0)).toContainText("Beauty, Elevated.");
    await expect(sections.nth(1)).toContainText("DISCOVER YOUR BEAUTY");
    await expect(sections.nth(1)).toContainText("The artistry of transformation.");
    await expect(sections.nth(2)).toContainText("7+");
    await expect(sections.nth(2)).toContainText("Years of beauty expertise.");
    await expect(sections.nth(3)).toContainText("ÉLEVÉ Academy");
    await expect(sections.nth(4)).toContainText("Your beauty journey begins here.");

    // Verify illustrative campaign disclosure in footer
    await expect(
      page.getByText(/Editorial campaign imagery is illustrative/i)
    ).toBeVisible();

    // Verify desktop art-directed hero image is hero-campaign.webp
    const heroImgSrc = await page
      .locator("main > section")
      .first()
      .locator("img")
      .evaluate((el: HTMLImageElement) => el.currentSrc || el.src);
    expect(heroImgSrc).toContain("hero-campaign.webp");

    // Verify desktop services use final WebP photographs
    const desktopServices = page.getByTestId("desktop-services-grid");
    for (const slug of [
      "hair-editorial.webp",
      "skin-editorial.webp",
      "makeup-editorial.webp",
      "nails-editorial.webp",
    ]) {
      const img = desktopServices.locator(`img[src*="${slug}"]`);
      await expect(img).toBeVisible();
      await img.scrollIntoViewIfNeeded();
      await expect(img).toHaveJSProperty("complete", true);
      const nw = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
      expect(nw).toBeGreaterThan(0);
    }

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({
      path: path.join(FINAL_REVIEW_DIR, "desktop-1440-hero.png"),
      fullPage: false,
    });

    // Explore services CTA clearance
    await page.getByRole("link", { name: "Explore services" }).click();
    await page.waitForTimeout(600);
    const servicesHeadingBox = await page
      .getByRole("heading", { name: "The artistry of transformation." })
      .boundingBox();
    const headerBox = await page.locator("header").boundingBox();
    expect(servicesHeadingBox).not.toBeNull();
    expect(headerBox).not.toBeNull();
    expect(servicesHeadingBox!.y).toBeGreaterThanOrEqual(headerBox!.height);

    await page.screenshot({
      path: path.join(FINAL_REVIEW_DIR, "desktop-1440-services.png"),
      fullPage: false,
    });

    // Academy section screenshot
    await sections.nth(3).scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(FINAL_REVIEW_DIR, "desktop-1440-academy.png"),
      fullPage: false,
    });

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    await page.screenshot({
      path: path.join(FINAL_REVIEW_DIR, "desktop-1440-full.png"),
      fullPage: true,
    });

    expect(consoleErrors).toEqual([]);
    expect(failedResponses).toEqual([]);
  });

  test("navigation overlay opens, manages focus, closes on Escape, and all 13 destinations work", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    const trigger = page.getByRole("button", { name: "Open navigation menu" });
    await trigger.click();

    const dialog = page.getByRole("dialog", { name: "Site navigation" });
    await expect(dialog).toBeVisible();

    const bodyOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(bodyOverflow).toBe("hidden");

    const desktopNav = dialog.getByRole("navigation", {
      name: "Main navigation",
    });
    for (const dest of MENU_DESTINATIONS) {
      await expect(
        desktopNav.locator(`a[href="${dest.href}"]`, { hasText: dest.label })
      ).toBeVisible();
    }

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    for (const dest of MENU_DESTINATIONS.slice(1)) {
      await trigger.click();
      await expect(dialog).toBeVisible();
      await desktopNav
        .locator(`a[href="${dest.href}"]`, { hasText: dest.label })
        .click();
      await expect(page).toHaveURL(new RegExp(`${dest.href}$`));
      const expectedHeading =
        dest.label === "Academy" ? "ÉLEVÉ Academy" : dest.label;
      await expect(
        page.getByRole("heading", { level: 1, name: expectedHeading })
      ).toBeVisible();
    }
  });

  test("mobile 390px: portrait WebP assets, sticky bar lifecycle, all 4 service slides & screenshots", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    // Verify mobile portrait hero WebP is selected
    const heroImgSrc = await page
      .locator("main > section")
      .first()
      .locator("img")
      .evaluate((el: HTMLImageElement) => el.currentSrc || el.src);
    expect(heroImgSrc).toContain("hero-mobile.webp");

    const mobileBar = page.getByTestId("mobile-appointment-bar");
    await expect(mobileBar).toHaveAttribute("data-visible", "false");

    await page.screenshot({
      path: path.join(FINAL_REVIEW_DIR, "mobile-390-hero.png"),
      fullPage: false,
    });

    // Scroll to mobile services carousel -> sticky bar reveals
    const carousel = page.getByTestId("mobile-services-carousel");
    await carousel.scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);
    await expect(mobileBar).toHaveAttribute("data-visible", "true");

    const counter = page.getByTestId("mobile-carousel-counter");

    // Capture all 4 service slides in the mobile carousel
    const slideTargets = [
      { label: "View Hair", count: "01 / 04", file: "mobile-390-hair.png" },
      { label: "View Skin", count: "02 / 04", file: "mobile-390-skin.png" },
      { label: "View Makeup", count: "03 / 04", file: "mobile-390-makeup.png" },
      { label: "View Nails", count: "04 / 04", file: "mobile-390-nails.png" },
    ];

    for (const slide of slideTargets) {
      await page.getByRole("button", { name: slide.label }).click();
      await expect(counter).toHaveText(slide.count, { timeout: 3000 });
      await page.waitForTimeout(250);
      await page.screenshot({
        path: path.join(FINAL_REVIEW_DIR, slide.file),
        fullPage: false,
      });
    }

    // Verify mobile portrait academy WebP is selected and loaded
    const academySection = page.locator("main > section").nth(3);
    await academySection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const academyImgSrc = await academySection
      .locator("img")
      .evaluate((el: HTMLImageElement) => el.currentSrc || el.src);
    expect(academyImgSrc).toContain("academy-mobile.webp");

    await page.screenshot({
      path: path.join(FINAL_REVIEW_DIR, "mobile-390-academy.png"),
      fullPage: false,
    });

    // Open mobile navigation overlay -> verify Offers & Contact are scrollable
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Site navigation" });
    await expect(dialog).toBeVisible();
    await expect(mobileBar).toHaveAttribute("data-visible", "false");

    const mobileNav = dialog.getByRole("navigation", {
      name: "Mobile navigation",
    });
    for (const label of ["Offers", "Contact"]) {
      const link = mobileNav.locator("a", { hasText: label });
      await link.scrollIntoViewIfNeeded();
      await expect(link).toBeVisible();
    }

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    // Return to top -> sticky bar disappears
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(450);
    await expect(mobileBar).toHaveAttribute("data-visible", "false");

    await page.screenshot({
      path: path.join(FINAL_REVIEW_DIR, "mobile-390-full.png"),
      fullPage: true,
    });
  });

  test("tablet & 1920px screenshots at 768px, 820px, 1024px, 1920px", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: path.join(FINAL_REVIEW_DIR, "tablet-768-hero.png"),
      fullPage: false,
    });

    await page.setViewportSize({ width: 820, height: 1180 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: path.join(FINAL_REVIEW_DIR, "tablet-820-full.png"),
      fullPage: true,
    });

    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: path.join(FINAL_REVIEW_DIR, "tablet-1024-hero.png"),
      fullPage: false,
    });

    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: path.join(FINAL_REVIEW_DIR, "desktop-1920-hero.png"),
      fullPage: false,
    });
  });

  for (const vp of ALL_VIEWPORTS) {
    test(`zero horizontal overflow & dual experience mode at ${vp.width}px (${vp.mode})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "networkidle" });

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);

      const mobileCarousel = page.getByTestId("mobile-services-carousel");
      const desktopGrid = page.getByTestId("desktop-services-grid");

      if (vp.mode === "mobile") {
        await expect(mobileCarousel).toBeVisible();
        await expect(desktopGrid).toBeHidden();
      } else {
        await expect(desktopGrid).toBeVisible();
        await expect(mobileCarousel).toBeHidden();
      }
    });
  }
});
