import { Page } from "@playwright/test";
import { BasePage } from "../pom/base-page";

export class HomePage extends BasePage{
    constructor(page : Page){
        super(page);
    }
    xpathSignupLogin = "//a[normalize-space()='Signup / Login']";
    async clickSignupLogin(){
        await this.page.waitForSelector(this.xpathSignupLogin, { state: 'visible' });
        await this.page.click(this.xpathSignupLogin);
        await this.page.waitForURL("**/login", { timeout: 10000 });
    }
}