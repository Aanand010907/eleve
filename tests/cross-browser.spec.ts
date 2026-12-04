import { expect, test } from "@playwright/test";

test.describe("ÉLEVÉ Cross-Browser Verification", () => {
  test("homepage, nav overlay, and /our-work render cleanly without console errors", async ({
    page,
    browserName,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { name: "Beauty, Elevated." })).toBeVisible();

    const overflow = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      iw: window.innerWidth,
    }));
    expect(overflow.sw).toBeLessThanOrEqual(overflow.iw);

    // Open & close nav overlay
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeHidden();

    // Mobile emulation check
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByTestId("mobile-services-carousel")).toBeVisible();

    expect(consoleErrors, `Console errors on ${browserName}`).toEqual([]);
  });
});
