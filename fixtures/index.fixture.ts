import { test as navigate } from "../fixtures/navigateToHomePage.ts";
import { test as signupLogin } from "../fixtures/login.ts";
import { mergeTests } from "@playwright/test";

export const test = mergeTests(navigate, signupLogin);
export const expect = test.expect;