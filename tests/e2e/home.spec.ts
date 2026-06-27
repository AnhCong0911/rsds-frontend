import { test, expect } from "@playwright/test";

test("home page displays welcome message", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Welcome to RSDS" })).toBeVisible();
});
