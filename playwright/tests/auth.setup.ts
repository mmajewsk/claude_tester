import fs from "node:fs";
import path from "node:path";
import { test as setup } from "@playwright/test";
import { AUTH_FILE } from "../playwright.config";
import { isOnApp, waitForAppReady } from "./helpers";

setup("log in and save the session", async ({ page }) => {
  const email = process.env.TRACTION_EMAIL;
  const password = process.env.TRACTION_PASSWORD;
  if (!email || !password) throw new Error("Set TRACTION_EMAIL and TRACTION_PASSWORD in .env");

  await page.goto("/login");
  await page.getByRole("textbox", { name: "Email address" }).fill(email);
  await page.getByRole("textbox", { name: "Password" }).fill(password);
  await page.getByRole("button", { name: "Log in" }).click();
  await page.waitForURL((url) => isOnApp(url), { timeout: 60_000 });
  await waitForAppReady(page);

  fs.mkdirSync(path.dirname(AUTH_FILE), { recursive: true });
  await page.context().storageState({ path: AUTH_FILE });
});
