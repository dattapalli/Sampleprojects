import { test } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { SecurePage } from "../pages/secure.page";
import { users } from "../test-data/user.data";

test("Valid login", async ({ page }) => {
  const login = new LoginPage(page);
  const secure = new SecurePage(page);

  await login.launch();
  await login.login(users.valid.username, users.valid.password);
  await secure.verifyLoginSuccess();
});

test("Invalid login", async ({ page }) => {
  const login = new LoginPage(page);

  await login.launch();
  await login.login(users.invalid.username, users.invalid.password);
  await login.flash.expectContains("invalid");
});