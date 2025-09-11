import { Page } from "@playwright/test";
import { test as navigateTest } from "./navigateToHomePage";


const test = navigateTest.extend<{ signupLoginPage: Page }>({
  signupLoginPage: async ({ homepage }, use) => {
    console.log("Login fixture: click Signup/Login");

    await homepage.waitForSelector("//a[normalize-space()='Signup / Login']", { state: 'visible' });
    await homepage.click("//a[normalize-space()='Signup / Login']");


    await use(homepage);

    console.log("Login fixture: cleanup");

  },
});

export { test };


