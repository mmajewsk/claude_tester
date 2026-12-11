import fs from "node:fs";
import path from "node:path";
import { expect, type Locator, type Page } from "@playwright/test";
import { BASE_URL } from "../playwright.config";

const APP_HOST = new URL(BASE_URL).host;
const PROGRESS = /Thinking|Almost There|Cross-referencing|could take a few moments/i;
const ERROR_TEXT = /something went wrong|an error occurred|internal server error|failed to (load|generate|fetch)/i;

export const SWOT_SECTIONS = ["Strengths", "Weaknesses", "Opportunities", "Threats"];

export function isOnApp(url: URL): boolean {
  return url.host === APP_HOST && url.pathname.startsWith("/home");
}

export function exactI(text: string): RegExp {
  const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`^\\s*${escaped}\\s*$`, "i");
}

export function label(page: Page, text: string): Locator {
  return page.getByText(exactI(text)).first();
}

export function button(page: Page, text: string): Locator {
  return page
    .getByRole("button", { name: exactI(text) })
    .or(page.getByText(exactI(text)))
    .first();
}

export function textBox(page: Page, hint: RegExp): Locator {
  return page
    .getByPlaceholder(hint)
    .or(page.getByRole("textbox", { name: hint }))
    .or(page.getByLabel(hint))
    .first();
}

export function collectConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));
  return errors;
}

export async function waitForAppReady(page: Page): Promise<void> {
  await expect(page.getByText(/Traction loading/i)).toBeHidden({ timeout: 90_000 });
}

export async function openApp(page: Page): Promise<void> {
  await page.goto("/home");
  await page.waitForLoadState("domcontentloaded");
  await page.waitForTimeout(2_000);
  const url = new URL(page.url());
  if (!isOnApp(url)) {
    throw new Error(`Not logged in (landed on ${url.host}${url.pathname}). Run "npm run auth" and log in.`);
  }
  await waitForAppReady(page);
}

export async function openTractionAI(page: Page): Promise<void> {
  await openApp(page);
  await page.getByText(exactI("Traction AI")).first().click();
  await expect(label(page, "Recommend companies")).toBeVisible();
}

export async function openQA(page: Page): Promise<void> {
  await openTractionAI(page);
  await label(page, "Q&A").click();
  await expect(qaBox(page)).toBeVisible();
}

export function qaBox(page: Page): Locator {
  return textBox(page, /ask (about|anything)/i);
}

export async function submitQA(page: Page, question: string): Promise<void> {
  const box = qaBox(page);
  await box.click();
  await box.fill(question);
  await page.getByRole("button", { name: /^\s*(ask|submit)\s*$/i }).first().click();
}

export async function openReport(page: Page, sidebarItem: string): Promise<void> {
  await openTractionAI(page);
  await label(page, sidebarItem).click();
}

export async function pickFromDropdown(page: Page, hint: RegExp, value: string): Promise<void> {
  const dropdown = page.getByRole("combobox").or(page.getByPlaceholder(hint)).first();
  await dropdown.click();
  await page.keyboard.type(value, { delay: 50 });
  await page
    .getByRole("option", { name: exactI(value) })
    .or(page.getByText(exactI(value)))
    .last()
    .click();
}

export async function bodyText(page: Page): Promise<string> {
  return page.locator("body").innerText();
}

export async function waitForAnswer(page: Page, timeout: number): Promise<string> {
  const deadline = Date.now() + timeout;
  const start = await bodyText(page);
  let previous = start;
  let stableSince = Date.now();
  while (Date.now() < deadline) {
    await page.waitForTimeout(1_500);
    const current = await bodyText(page);
    if (current !== previous) {
      previous = current;
      stableSince = Date.now();
      continue;
    }
    const grew = current.length > start.length + 40;
    const quiet = Date.now() - stableSince >= 6_000;
    if (grew && quiet && !PROGRESS.test(current)) return current;
  }
  throw new Error(`No finished answer within ${timeout / 1000} s`);
}

export function after(text: string, marker: string): string {
  const at = text.toLowerCase().lastIndexOf(marker.toLowerCase());
  return at === -1 ? "" : text.slice(at + marker.length);
}

export function expectNoError(text: string): void {
  expect(text).not.toMatch(ERROR_TEXT);
}

export function expectSwot(text: string): void {
  for (const section of SWOT_SECTIONS) expect(text).toMatch(new RegExp(section, "i"));
}

export async function expectHistoryEntry(page: Page, prefix: string): Promise<void> {
  const escaped = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  await expect
    .poll(async () => page.getByText(new RegExp(escaped, "i")).count(), { timeout: 20_000 })
    .toBeGreaterThanOrEqual(2);
}

export function requestJudgement(scenario: string, criteria: string[], text: string): void {
  const dir = path.join(__dirname, "..", "test-results", "judgements");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, `${scenario}.json`),
    JSON.stringify({ scenario, criteria, text: text.slice(-12_000) }, null, 2),
  );
}
