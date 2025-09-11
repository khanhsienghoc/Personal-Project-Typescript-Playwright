import { test } from "../fixtures/index.fixture.ts";
import { SignUpLoginPage } from "../pom/signup-login-page";

test.describe.serial('Register a user', () =>{
    test('Register new account', async( { signupLoginPage } ) =>{
        const signuploginPage = new SignUpLoginPage(signupLoginPage);
        await signuploginPage.fillInTextBoxByField('signup-name','khanh');
        await signuploginPage.fillInTextBoxByField('signup-email','khanh@gmail.com');
        await signuploginPage.clickLoginOrRegisterButton('signup')
    })
})