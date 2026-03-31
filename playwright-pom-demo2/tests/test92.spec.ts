import { test } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { SecurePage } from "../pages/secure.page";

test("Valid user should login successfully", async ({ page }) => {
  const lp = new LoginPage(page);
  const sp = new SecurePage(page);
  await lp.launch();
  await lp.login("tomsmith", "SuperSecretPassword!");
  await sp.verifyLoginSuccess();
});

test("Invalid user should see error message", async ({ page }) => {
  const lp = new LoginPage(page);
  await lp.launch();
  await lp.login("tomsmith", "fhhgjhj"); //wrongpassword
  await lp.verifyErrorMessage();
});