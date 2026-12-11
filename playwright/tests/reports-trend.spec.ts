import { expect, test, type Page } from "@playwright/test";
import {
  after,
  bodyText,
  button,
  expectHistoryEntry,
  expectNoError,
  expectSwot,
  label,
  openReport,
  openTractionAI,
  requestJudgement,
  textBox,
  waitForAnswer,
} from "./helpers";

const PROMPT = "[claude-test] solid-state batteries";

test.describe.serial("trend report", () => {
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
  });

  test.afterAll(async () => {
    await page.close();
  });

  test("reports-trend-prompt", async () => {
    await openReport(page, "Trend report");
    await textBox(page, /describe the trend or technology/i).fill(PROMPT);
    await button(page, "CREATE REPORT").click();

    await expect(button(page, "SWOT REPORT")).toBeVisible({ timeout: 90_000 });
    const report = after(await bodyText(page), PROMPT);
    await expect(button(page, "RECOMMEND COMPANIES")).toBeVisible();
    expect(report).toMatch(/Current Trends/i);
    expect(report).toMatch(/Challenges/i);
    await expect(page.getByText(/dive deeper/i).or(page.getByRole("button", { name: /dive deeper/i })).first()).toBeAttached();
    expectNoError(report);
    await expectHistoryEntry(page, PROMPT);
    requestJudgement(
      "reports-trend-prompt",
      ["The report is about solid-state batteries", "It is split into sections including Current Trends and Challenges with numbered entries"],
      report,
    );
  });

  test("reports-trend-followup-swot", async () => {
    await button(page, "SWOT REPORT").click();
    const text = await waitForAnswer(page, 90_000);

    expectSwot(text);
    expectNoError(text);
    expect(text, "trend report should still be shown above the SWOT").toMatch(/Current Trends/i);
    requestJudgement(
      "reports-trend-followup-swot",
      ["A SWOT analysis about solid-state batteries is present", "It covers Strengths, Weaknesses, Opportunities and Threats"],
      text,
    );
  });

  test("reports-history", async () => {
    await openTractionAI(page);
    const trendItem = label(page, "Trend report");
    await trendItem.locator("xpath=following::*[normalize-space(.)='See History'][1]").click();

    await expect(label(page, "HISTORY")).toBeVisible();
    await expect(label(page, "New report")).toBeVisible();
    await expect(label(page, "Recent")).toBeVisible();
    await expect(textBox(page, /create a trend report/i)).toBeVisible();
    await expect(button(page, "SUBMIT")).toBeVisible();

    const entries = page.getByText(PROMPT);
    const countBefore = await entries.count();
    await entries.first().click();

    await expect(button(page, "SWOT REPORT")).toBeVisible({ timeout: 10_000 });
    await expect(button(page, "RECOMMEND COMPANIES")).toBeVisible();
    expect(await bodyText(page)).toMatch(/Current Trends/i);
    expect(await entries.count()).toBeLessThanOrEqual(countBefore + 1);
  });
});
