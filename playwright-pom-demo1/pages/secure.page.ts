import { expect, type Locator, type Page } from "@playwright/test";

export class SecurePage {
  readonly page: Page;
  readonly header: Locator;
  readonly successMessage: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.locator("h2");
    this.successMessage = page.locator("#flash");
    this.logoutButton = page.locator("a.button", { hasText: "Logout" });
  }

  async clickLogout(){
    await this.logoutButton.click();
  }

  async verifyLoginSuccess() {
    await expect(this.header).toHaveText("Secure Area");
    await expect(this.successMessage).toContainText("secure area");
  }
}