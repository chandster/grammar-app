import { test, expect } from "@playwright/test";

test("clicking Check adds text below the button", async ({ page }) => {
  await page.goto("/");

  const editor = page.locator('[role="textbox"]');
  await editor.click();
  await editor.fill("hello world test input");

  const checkButton = page.getByRole("button", { name: "Check" });
  await checkButton.click();

  const output = page.locator('[aria-label="Output text"]');
  await expect(output).toBeVisible({ timeout: 10000 });
  await expect(output).not.toHaveValue("");
});
