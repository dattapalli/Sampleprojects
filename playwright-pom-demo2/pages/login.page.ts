import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly flashMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByLabel("Username");
    this.passwordInput = page.getByLabel("Password");
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.flashMessage = page.locator("#flash");
  }

  async launch() {
    await this.goto("https://the-internet.herokuapp.com/login");
    await this.expectUrl(/login/);
  }

    async login(username: string, password: string) {
    await this.fill(this.usernameInput, username, "Username");
    await this.fill(this.passwordInput, password, "Password");
    await this.click(this.loginButton, "Login button");
  }

  async verifyErrorMessage() {
    await expect(this.flashMessage).toContainText("invalid");
  }
}