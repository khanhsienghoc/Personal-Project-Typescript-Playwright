import { Page } from "@playwright/test";
import { BasePage } from "../pom/base-page";

export class SignUpLoginPage extends BasePage{
    xpathTextBoxByField = "//input[@data-qa = '{$field}']";
    xpathLoginButton = "//button[@data-qa = '{$buttonName}-button']";

    constructor(page : Page){
        super(page);
    }
    
    async fillInTextBoxByField(field: string, text: string){
        const xpathTextBox = this.xpathTextBoxByField.replace('{$field}', field);
        console.log(xpathTextBox);
        console.log(`Fill ${field} with ${text}`);
        await this.fillTextInTextBox(xpathTextBox, text);
    }
    async clickLoginOrRegisterButton(buttonName: string){
        const xpathButton = this.xpathLoginButton.replace('{$buttonName}', buttonName);
        console.log(`Click button: ${buttonName}`);
        await this.clickOnButton(xpathButton);
    }
    
}