import { expect, test } from "@playwright/test";
import { bodyText, collectConsoleErrors, isOnApp, openApp } from "./helpers";

test("smoke-home", async ({ page }) => {
  const errors = collectConsoleErrors(page);
  await openApp(page);
  expect(isOnApp(new URL(page.url()))).toBe(true);
  expect((await bodyText(page)).trim().length).toBeGreaterThan(50);
  expect(errors).toEqual([]);
});
