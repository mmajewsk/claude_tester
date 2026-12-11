import { expect, test } from "@playwright/test";
import {
  after,
  button,
  expectHistoryEntry,
  expectNoError,
  openReport,
  requestJudgement,
  textBox,
  waitForAnswer,
} from "./helpers";

test("reports-recommend-companies", async ({ page }) => {
  const prompt = "[claude-test] computer vision for warehouse inventory";
  await openReport(page, "Recommend companies");
  await textBox(page, /describe the need or technology/i).fill(prompt);
  await button(page, "FIND COMPANIES").click();

  const result = after(await waitForAnswer(page, 120_000), prompt);
  expectNoError(result);
  await expect(page.locator('a[href*="/companies/"]').or(button(page, "GO TO PROFILE")).first()).toBeVisible();
  await expectHistoryEntry(page, "[claude-test] computer vision");
  requestJudgement(
    "reports-recommend-companies",
    ["Several companies are listed", "Each has a short description relevant to computer vision for warehouse inventory"],
    result,
  );
});

for (const kind of ["Projects", "ideas"] as const) {
  const id = `reports-recommend-${kind.toLowerCase()}`;
  test(id, async ({ page }) => {
    const prompt = "[claude-test] reduce last mile delivery cost";
    await openReport(page, `Recommend ${kind}`);
    await textBox(page, /goal or challenge/i).fill(prompt);
    await button(page, `RECOMMEND ${kind}`).click();

    const result = after(await waitForAnswer(page, 120_000), prompt);
    expect(result.trim().length).toBeGreaterThan(10);
    expectNoError(result);
    await expectHistoryEntry(page, "[claude-test] reduce last mile");
    requestJudgement(
      id,
      [
        `The result lists existing Traction ${kind.toLowerCase()}, or states clearly that none match`,
        `Any listed ${kind.toLowerCase()} have a name and a reason they are relevant`,
      ],
      result,
    );
  });
}
