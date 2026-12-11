import { expect, test, type Page } from "@playwright/test";
import {
  after,
  button,
  expectHistoryEntry,
  expectNoError,
  label,
  openQA,
  requestJudgement,
  submitQA,
  waitForAnswer,
} from "./helpers";

test("qa-hello", async ({ page }) => {
  await openQA(page);
  await submitQA(page, "hello");
  await expect(label(page, "hello")).toBeVisible();

  const text = await waitForAnswer(page, 30_000);
  const reply = after(text, "hello");
  expect(reply.trim().length).toBeGreaterThan(10);
  expectNoError(reply);
  await expectHistoryEntry(page, "hello");
  requestJudgement("qa-hello", ["The assistant reply is a greeting or an offer to help, not an error"], reply);
});

test.describe.serial("web search conversation", () => {
  const WEATHER = "i want to meet a startup from seattle today, what is the weather like right now in seattle, check on the web";
  const FOLLOWUP = "AI for healthcare startup in seattle";
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
  });

  test.afterAll(async () => {
    await page.close();
  });

  test("qa-web-search", async () => {
    await openQA(page);
    const newChat = label(page, "New chat");
    if (await newChat.isVisible()) await newChat.click();
    await submitQA(page, WEATHER);
    await expect(page.getByText(WEATHER).first()).toBeVisible();

    const text = await waitForAnswer(page, 60_000);
    const reply = after(text, WEATHER);
    expectNoError(reply);
    expect(reply).toMatch(/\d+\s*°\s*[FC]|\d+\s*degrees/i);
    expect(reply).not.toMatch(/can(no|')t browse|unable to (browse|access the web)/i);
    await expect(page.locator('a[href^="http"]:not([href*="tractionstaging.com"])').first()).toBeVisible();
    await expectHistoryEntry(page, "i want to meet a startup");
    requestJudgement(
      "qa-web-search",
      ["The reply gives current Seattle weather with a temperature and conditions", "The reply cites at least one web source"],
      reply,
    );
  });

  test("qa-followup-companies", async () => {
    const historyBefore = await page.getByText(/i want to meet a startup/i).count();
    await submitQA(page, FOLLOWUP);

    await expect(button(page, "COMPARISON MATRIX")).toBeVisible({ timeout: 90_000 });
    const text = await waitForAnswer(page, 30_000).catch(() => page.locator("body").innerText());
    const reply = after(text, FOLLOWUP);

    await expect(page.getByText(WEATHER).first()).toBeVisible();
    expect(await page.getByText(/i want to meet a startup/i).count()).toBe(historyBefore);
    expectNoError(reply);
    await expect(page.locator('a[href*="/companies/"]').first()).toBeVisible();
    requestJudgement(
      "qa-followup-companies",
      [
        "The reply lists several Seattle-area healthcare AI companies",
        "Each company has a description and a line on why it is relevant",
      ],
      reply,
    );
  });
});
