import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "small-mobile-320", width: 320, height: 640 },
  { name: "mobile-375", width: 375, height: 812 },
  { name: "mobile-430", width: 430, height: 932 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "laptop-1024", width: 1024, height: 768 },
  { name: "laptop-1280", width: 1280, height: 800 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

test.describe("Ramayanam bilingual & responsive verification", () => {
  for (const vp of VIEWPORTS) {
    test(`renders homepage with zero horizontal overflow at ${vp.name}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/ml");

      await expect(page.locator("h1")).toContainText("രാമായണം");

      const overflowReport = await page.evaluate(() => {
        const docWidth = document.documentElement.clientWidth;
        const scrollWidth = document.documentElement.scrollWidth;
        if (scrollWidth <= docWidth) return { scrollWidth, docWidth, offenders: [] };
        const offenders: string[] = [];
        for (const el of Array.from(document.querySelectorAll("*"))) {
          if (el.classList?.contains("sr-only")) continue;
          const rect = el.getBoundingClientRect();
          if (rect.right > docWidth + 1 || rect.left < -1) {
            offenders.push(
              `${el.tagName}.${String(el.className).slice(0, 50)} sw=${el.scrollWidth} left=${Math.round(rect.left)} right=${Math.round(rect.right)} docWidth=${docWidth}`,
            );
          }
        }
        return { scrollWidth, docWidth, offenders: offenders.slice(0, 10) };
      });
      expect(overflowReport.offenders, JSON.stringify(overflowReport)).toEqual([]);
      expect(overflowReport.scrollWidth).toBeLessThanOrEqual(overflowReport.docWidth);
    });
  }

  test("preserves route when switching between Malayalam and English", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/ml/kandas/bala-kanda");
    await expect(page.locator("h1")).toContainText("ബാലകാണ്ഡം");

    await page.getByRole("link", { name: /Switch language to English/i }).click();
    await expect(page).toHaveURL(/\/en\/kandas\/bala-kanda$/);
    await expect(page.locator("h1")).toContainText("Bala Kanda");
  });

  test("opens search dialog, searches Malayalam query, and navigates to story", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/ml");

    await page.getByRole("button", { name: "തിരയുക" }).click();
    const searchInput = page.getByRole("searchbox");
    await searchInput.fill("ഗുഹൻ");

    await page
      .getByRole("dialog")
      .getByRole("link", { name: /ഗുഹനും ശ്രീരാമനും തമ്മിലുള്ള സൗഹൃദം/i })
      .click();
    await expect(page).toHaveURL(/\/ml\/stories\/guha-and-rama$/);
    await expect(page.locator("h1")).toContainText("ഗുഹനും ശ്രീരാമനും");
  });

  test("mobile hamburger menu works cleanly at 375px", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/ml");

    await page.getByRole("button", { name: "മെനു തുറക്കുക" }).click();
    await expect(
      page.getByRole("dialog", { name: "മെനു തുറക്കുക" }),
    ).toBeVisible();
    await page
      .getByRole("dialog")
      .getByRole("link", { name: "കാണ്ഡങ്ങൾ" })
      .click();

    await expect(page).toHaveURL(/\/ml\/kandas$/);
  });
});
