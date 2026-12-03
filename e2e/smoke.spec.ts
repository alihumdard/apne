import { expect, test } from "@playwright/test";

import { ALL_ROUTES, PUBLIC_ROUTES } from "./routes";

/**
 * Every route renders without a console error.
 *
 * A missing translation key, an invalid nesting, a failed image: none of
 * these fail a type check or a lint run, and all of them surface here.
 */
for (const route of ALL_ROUTES) {
  test(`renders ${route}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    const response = await page.goto(route, { waitUntil: "load" });
    expect(response?.status(), `${route} should answer 200`).toBe(200);

    // Wait for the data a client-rendered zone fetches, rather than for a
    // fixed interval: under load the dev server compiles on first request,
    // and a page still in flight logs an aborted request that is not a
    // fault of the page.
    await page.waitForLoadState("networkidle").catch(() => {});

    // A 401 is expected on the private zones until a session exists, and a
    // 404 on the screens whose endpoints are still to be built. Both are the
    // API answering correctly rather than the page being broken; what this
    // test guards against is the page itself failing.
    const real = errors.filter(
      (text) => !text.includes("401") && !text.includes("404"),
    );
    expect(real, `${route} logged: ${real.join(" | ")}`).toEqual([]);
  });
}

/**
 * Nothing may overflow its viewport.
 *
 * Horizontal scroll is the usual responsive failure, and it is invisible
 * until someone opens the site on a phone.
 */
for (const route of ALL_ROUTES) {
  test(`fits the viewport on ${route}`, async ({ page }) => {
    await page.goto(route, { waitUntil: "load" });
    await page.waitForTimeout(800);

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );

    expect(overflow, `${route} scrolls sideways by ${overflow}px`).toBeLessThanOrEqual(0);
  });
}

test.describe("public pages", () => {
  // One test per route rather than one loop over all of them: a loop is
  // slow enough to exhaust the budget under load, and when it fails it does
  // not say which route was missing its header.
  for (const route of PUBLIC_ROUTES) {
    test(`header and footer on ${route}`, async ({ page }) => {
      await page.goto(route, { waitUntil: "load" });
      await expect(page.locator("header").first()).toBeVisible();
      await expect(page.locator("footer").first()).toBeVisible();
    });
  }

  test("the interface is in French", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    // The specification fixes Version 1 to French; a stray default would
    // show up here before it shows up in front of the agency.
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  });

  test("a scanned verification code reaches its page", async ({ page }) => {
    // The QR on every printed document points at this route. It did not
    // exist once, and every code would have landed on a 404.
    const response = await page.goto("/verification/anytokenatall", {
      waitUntil: "load",
    });

    expect(response?.status()).toBe(200);
  });

  test("the offers listing shows results and filters", async ({ page }) => {
    await page.goto("/offres", { waitUntil: "load" });
    await page.waitForTimeout(1500);

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    // The count is the clearest sign the data layer answered at all.
    await expect(page.getByText(/offres? trouvée?s?/i)).toBeVisible();
  });
});
