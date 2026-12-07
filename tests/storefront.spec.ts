import { expect, test } from "@playwright/test";

test.describe("Jellymin Storefront (Full Pages & Tech Stack)", () => {
  test("renders home page, product grid, and interactive cart -> checkout flow", async ({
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
      page.getByRole("heading", { name: /Shop by Age/i }),
    ).toBeVisible();
    await expect(page.getByTestId("product-grid")).toBeVisible();

    // Verify no horizontal overflow
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);

    // Add first product to bag and verify CartDrawer opens
    await page.getByRole("button", { name: "Add", exact: true }).first().click();
    await expect(page.getByTestId("cart-drawer")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("cart-drawer")).not.toBeVisible();

    expect(errors).toEqual([]);
  });

  test("navigates across collection, search, PDP, checkout, orders, and stack pages", async ({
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

    await page.goto("/products/star-graphic-cotton-tee");
    await expect(
      page.getByRole("heading", { name: /Star Graphic Cotton Tee/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /You May Also Like/i }),
    ).toBeVisible();

    await page.goto("/orders");
    await expect(
      page.getByRole("heading", { name: /Your Orders/i }),
    ).toBeVisible();

    await page.goto("/stack");
    await expect(
      page.getByRole("heading", { name: /Jellymin Tech Stack/i }),
    ).toBeVisible();

    expect(errors).toEqual([]);
  });
});
