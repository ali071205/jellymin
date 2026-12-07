import { expect, test } from "@playwright/test";

test.describe("Jellymin Storefront (aakash-prompting UI)", () => {
  test("renders exact home page sections, hero, categories, age grid, and cart drawer without errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/");

    await expect(
      page.getByRole("link", { name: "Jellymin home" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Little Stars/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Shop by Category/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Boys & Girls Collection/i }),
    ).toBeVisible();

    const genderGroup = page.getByRole("group", { name: "Gender filter" });
    const filterTrigger = page.getByTestId("filter-trigger");
    await expect(genderGroup).toBeVisible();
    await expect(filterTrigger).toBeVisible();

    const [genderBox, filterBox] = await Promise.all([
      genderGroup.boundingBox(),
      filterTrigger.boundingBox(),
    ]);
    expect(genderBox).not.toBeNull();
    expect(filterBox).not.toBeNull();
    if (genderBox && filterBox) {
      expect(Math.abs(genderBox.y - filterBox.y)).toBeLessThanOrEqual(8);
      expect(genderBox.x + genderBox.width).toBeLessThan(filterBox.x);
    }

    await filterTrigger.click();
    const filterMenu = page.getByTestId("filter-menu");
    await expect(filterMenu).toBeVisible();
    await filterMenu.getByRole("button", { name: /2–4 Years/i }).click();
    await expect(page.getByText("Age: 2-4 Yrs")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(filterMenu).not.toBeVisible();
    await page.getByRole("button", { name: /Clear age/i }).click();

    // Verify no horizontal overflow
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);

    // Verify all visible images loaded properly
    const brokenImages = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img"))
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.getAttribute("src")),
    );
    expect(brokenImages).toEqual([]);

    // Open and close Shopping Bag drawer (including Escape key)
    await page.getByTestId("open-cart-button").click();
    await expect(page.getByTestId("cart-drawer")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("cart-drawer")).not.toBeVisible();

    expect(errors).toEqual([]);
  });

  test("navigates to collection and search pages without errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/collections/boys");
    await expect(
      page.getByRole("heading", { name: /Boys Collection/i }),
    ).toBeVisible();

    await page.goto("/search?q=tee");
    await expect(
      page.getByRole("heading", { name: /Results for “tee”/i }),
    ).toBeVisible();

    expect(errors).toEqual([]);
  });
});
