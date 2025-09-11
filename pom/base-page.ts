import { expect, Page, Locator } from "@playwright/test";
import { time } from "console";
export class BasePage{
    page : Page
    xpathMenu = "//li//a[contains(text(), '${menu}')]";
    constructor(page: Page){
        this.page = page;
    }
    async navigateTo(url: string){
        await this.page.goto(url);
    }
    async clickOnButton(xpath: string){
        const button = this.page.locator(xpath);
        await button.waitFor({ state: 'visible'});
        await expect(button).toBeEnabled();
        await button.click();
    }
    async fillTextInTextBox(xpath: string, text: string){
        const locator = this.page.locator(xpath);
        await expect(locator).toBeVisible();
      //  await locator.clear();
        await locator.fill(text);
    }
    async clickOnMenu(menuName: string){
        const xpathMenu = this.xpathMenu.replace('${menu}', menuName);
        return this.page.locator(xpathMenu).click();
    }
}