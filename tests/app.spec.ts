import { test, expect } from "@playwright/test";

test("app loads with German UI", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("Checka");
  await expect(page.getByText("Dein täglicher Lernbegleiter")).toBeVisible();
});

test("learner view is default route", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Mein Lernen" })).toBeVisible();
});

test("admin view loads", async ({ page }) => {
  await page.goto("/admin");
  await expect(page.getByRole("heading", { name: "Verwaltung" })).toBeVisible();
});

test("navigation links work", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Verwaltung" }).click();
  await expect(page.getByRole("heading", { name: "Verwaltung" })).toBeVisible();
  await page.getByRole("link", { name: "Lernen" }).click();
  await expect(page.getByRole("heading", { name: "Mein Lernen" })).toBeVisible();
});
