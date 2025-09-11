import { Page, test as base } from "@playwright/test";

const test = base.extend<{ homepage: Page }>({
  homepage: async ({ page }, use) => {
    console.log("Navigate fixture: open website");
     await page.goto("https://www.automationexercise.com/", {
      waitUntil: "domcontentloaded",
      timeout: 60000
    });
    await use(page);
    console.log("Navigate fixture: cleanup");
  },
});

export { test };