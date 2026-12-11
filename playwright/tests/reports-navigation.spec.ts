import { expect, test } from "@playwright/test";
import { button, collectConsoleErrors, label, openTractionAI, textBox } from "./helpers";

const FORMS = [
  { item: "Recommend companies", box: /describe the need or technology/i, submit: "FIND COMPANIES", toggle: "SELECT COMPANY" },
  { item: "Recommend Projects", box: /goal or challenge/i, submit: "RECOMMEND PROJECTS", toggle: "SELECT PROJECT" },
  { item: "Recommend ideas", box: /goal or challenge/i, submit: "RECOMMEND IDEAS", toggle: "SELECT IDEA" },
  { item: "SWOT analysis", box: /what should the analysis focus on/i, submit: "CREATE SWOT", toggle: "SELECT COMPANY" },
  { item: "Trend report", box: /describe the trend or technology/i, submit: "CREATE REPORT", toggle: null },
  { item: "Company snapshot", box: null, submit: "CREATE SNAPSHOT", toggle: null },
];

test("reports-navigation", async ({ page }) => {
  const errors = collectConsoleErrors(page);
  await openTractionAI(page);

  await expect(label(page, "RECOMMEND")).toBeVisible();
  await expect(label(page, "INSIGHTS")).toBeVisible();
  await expect(page.getByText(/see history/i)).toHaveCount(FORMS.length);

  for (const form of FORMS) {
    await test.step(form.item, async () => {
      await label(page, form.item).click();
      await expect(button(page, form.submit)).toBeVisible();
      if (form.box) await expect(textBox(page, form.box)).toBeVisible();
      else await expect(page.getByRole("combobox").or(page.getByText(/^\s*company\s*$/i)).first()).toBeVisible();

      if (form.toggle) {
        await expect(label(page, "ENTER PROMPT")).toBeVisible();
        await label(page, form.toggle).click();
        await expect(textBox(page, form.box!)).toBeHidden();
        await label(page, "ENTER PROMPT").click();
        await expect(textBox(page, form.box!)).toBeVisible();
      } else {
        await expect(page.getByText(exactToggle())).toHaveCount(0);
      }
    });
  }

  expect(errors).toEqual([]);
});

function exactToggle(): RegExp {
  return /^\s*enter prompt\s*$/i;
}
