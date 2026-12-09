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

    const categoryGenderSwitch = page.getByTestId("category-gender-switch");
    await expect(categoryGenderSwitch).toBeVisible();
    await expect(
      categoryGenderSwitch.getByRole("button", { name: /^All$/i }),
    ).toHaveCount(0);

    const boysCategories = page.getByTestId("category-group-boys");
    await expect(boysCategories).toBeVisible();
    await expect(page.getByTestId("category-group-girls")).toHaveCount(0);
    await expect(
      boysCategories.getByRole("heading", { name: /Boys Categories/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /^Boys Collection$/i }),
    ).toBeVisible();

    await categoryGenderSwitch.getByRole("button", { name: /^Girls$/i }).click();
    const girlsCategories = page.getByTestId("category-group-girls");
    await expect(girlsCategories).toBeVisible();
    await expect(page.getByTestId("category-group-boys")).toHaveCount(0);
    await expect(
      girlsCategories.getByRole("heading", { name: /Girls Categories/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /^Girls Collection$/i }),
    ).toBeVisible();

    await categoryGenderSwitch.getByRole("button", { name: /^Boys$/i }).click();
    await expect(
      page
        .getByTestId("category-group-boys")
        .getByRole("link", { name: /Graphic Tees/i }),
    ).toBeVisible();

    await expect(page.getByTestId("toolbar-gender-switch")).toHaveCount(0);

    const discoveryTabs = page.getByRole("tablist", { name: "Collections" });
    const filterTrigger = page.getByTestId("filter-trigger");
    await expect(discoveryTabs).toBeVisible();
    await expect(filterTrigger).toBeVisible();

    const [tabsBox, filterBox] = await Promise.all([
      discoveryTabs.boundingBox(),
      filterTrigger.boundingBox(),
    ]);
    expect(tabsBox).not.toBeNull();
    expect(filterBox).not.toBeNull();
    if (tabsBox && filterBox) {
      expect(Math.abs(tabsBox.y - filterBox.y)).toBeLessThanOrEqual(8);
      expect(tabsBox.x + tabsBox.width).toBeLessThan(filterBox.x);
    }

    await filterTrigger.click();
    const filterMenu = page.getByTestId("filter-menu");
    await expect(filterMenu).toBeVisible();
    await filterMenu.getByRole("button", { name: /2–4 Years/i }).click();
    const activeBar = page.getByTestId("active-filters-bar");
    await expect(activeBar).toBeVisible();
    await expect(
      activeBar.getByRole("button", { name: /Remove Age: 2-4 Yrs/i }),
    ).toBeVisible();

    // Selecting a different age replaces the previous age filter
    await filterMenu.getByRole("button", { name: /5–7 Years/i }).click();
    await expect(
      activeBar.getByRole("button", { name: /Remove Age: 2-4 Yrs/i }),
    ).toHaveCount(0);
    await expect(
      activeBar.getByRole("button", { name: /Remove Age: 5-7 Yrs/i }),
    ).toBeVisible();

    // Adding a second filter keeps both chips visible; selecting a newer sort replaces the previous sort
    await filterMenu.getByRole("button", { name: /Oldest/i }).click();
    await expect(
      activeBar.getByRole("button", { name: /Remove Oldest/i }),
    ).toBeVisible();
    await expect(page.getByTestId("filter-count-badge")).toHaveText("2");

    // Adding Price: High to low alongside Newest keeps BOTH chips visible (count 3 with Age)
    await filterMenu.getByRole("button", { name: /^Newest$/i }).click();
    await expect(
      activeBar.getByRole("button", { name: /Remove Oldest/i }),
    ).toHaveCount(0);
    await expect(
      activeBar.getByRole("button", { name: /Remove Newest/i }),
    ).toBeVisible();
    await filterMenu
      .getByRole("button", { name: /Price: High to low/i })
      .click();
    await expect(
      activeBar.getByRole("button", { name: /Remove Newest/i }),
    ).toBeVisible();
    await expect(
      activeBar.getByRole("button", { name: /Remove Price: High to low/i }),
    ).toBeVisible();
    await expect(page.getByTestId("filter-count-badge")).toHaveText("3");
    await page.keyboard.press("Escape");
    await expect(filterMenu).not.toBeVisible();

    await activeBar.getByRole("button", { name: /Clear all/i }).click();
    await expect(activeBar).toHaveCount(0);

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

    await page.goto("/collections/girls?category=Hoodies");
    await expect(
      page.getByRole("heading", { name: /Girls — Hoodies/i }),
    ).toBeVisible();
    await expect(page.getByTestId("category-gender-switch")).toHaveCount(0);
    await expect(page.getByTestId("active-filters-bar")).toHaveCount(0);
    await expect(page.getByTestId("filter-trigger")).toBeVisible();

    await page.getByTestId("filter-trigger").click();
    const collectionFilterMenu = page.getByTestId("filter-menu");
    await collectionFilterMenu
      .getByRole("button", { name: /Price: High to low/i })
      .click();
    await page.keyboard.press("Escape");
    await expect(collectionFilterMenu).not.toBeVisible();
    const collectionActiveBar = page.getByTestId("active-filters-bar");
    await expect(
      collectionActiveBar.getByRole("button", {
        name: /Remove Price: High to low/i,
      }),
    ).toBeVisible();
    await collectionActiveBar
      .getByRole("button", { name: /Remove Price: High to low/i })
      .click();
    await expect(page.getByTestId("active-filters-bar")).toHaveCount(0);

    await page.getByTestId("back-to-categories").click();
    await expect(
      page.getByRole("heading", { name: /Shop by Category/i }),
    ).toBeVisible();

    await page.goto("/search?q=tee");
    await expect(
      page.getByRole("heading", { name: /Results for “tee”/i }),
    ).toBeVisible();

    await page.goto("/privacy-policy");
    await expect(
      page.getByRole("heading", {
        name: /Privacy, Damage & Cancellation Policy/i,
      }),
    ).toBeVisible();
    await expect(page.getByText(/72 hours of delivery/i).first()).toBeVisible();
    await expect(
      page.getByText(/uncut unboxing video/i).first(),
    ).toBeVisible();

    await page.goto("/checkout-review");
    await expect(
      page.getByRole("heading", { name: /Review & Checkout/i }),
    ).toBeVisible();

    await page.goto("/account");
    await expect(
      page.getByRole("heading", { name: /Account & Order Status|Sign in to Jellymins/i }),
    ).toBeVisible();

    expect(errors).toEqual([]);
  });
});
