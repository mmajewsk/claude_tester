import { expect, test } from "@playwright/test";
import {
  after,
  bodyText,
  button,
  expectHistoryEntry,
  expectNoError,
  expectSwot,
  label,
  openReport,
  pickFromDropdown,
  requestJudgement,
  textBox,
  waitForAnswer,
} from "./helpers";

test("reports-swot-prompt", async ({ page }) => {
  const prompt = "[claude-test] competitive position in grid-scale storage";
  await openReport(page, "SWOT analysis");
  await textBox(page, /what should the analysis focus on/i).fill(prompt);
  await button(page, "CREATE SWOT").click();

  const report = after(await waitForAnswer(page, 90_000), prompt);
  expectSwot(report);
  expectNoError(report);
  await expectHistoryEntry(page, "[claude-test] competitive position");
  requestJudgement(
    "reports-swot-prompt",
    ["The report is about grid-scale storage", "Strengths, Weaknesses, Opportunities and Threats are each non-empty"],
    report,
  );
});

test("reports-swot-company", async ({ page }) => {
  await openReport(page, "SWOT analysis");
  await label(page, "SELECT COMPANY").click();
  await pickFromDropdown(page, /select company/i, "Amazon");
  await button(page, "CREATE SWOT").click();

  const report = await waitForAnswer(page, 90_000);
  expectSwot(report);
  expect(report).toMatch(/Amazon/);
  expectNoError(report);
  requestJudgement(
    "reports-swot-company",
    ["The report is about Amazon", "Strengths, Weaknesses, Opportunities and Threats are each non-empty"],
    report,
  );
});

test("reports-company-snapshot", async ({ page }) => {
  await openReport(page, "Company snapshot");
  await pickFromDropdown(page, /company/i, "Amazon");
  await button(page, "CREATE SNAPSHOT").click();

  const report = await waitForAnswer(page, 90_000);
  expect(report).toMatch(/Amazon/);
  expectNoError(report);
  expect(await bodyText(page)).toMatch(/funding/i);
  requestJudgement(
    "reports-company-snapshot",
    ["The snapshot is about Amazon", "It covers the company's profile, funding and products"],
    report,
  );
});
