import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class SecurePage extends BasePage {
  readonly header: Locator;
  readonly successMessage: Locator;
  readonly logoutButton: Locator;

    constructor(page: Page) {
    super(page);
    // accessibility & role-based locators
    this.header = page.getByRole("heading", { level: 2 });
    this.successMessage = page.locator(".flash.success");
    this.logoutButton = page.getByRole("link", { name: "Logout" });
  }

  
  async clickLogout(){
    await this.click(this.logoutButton, "Logout Button");
  }

  async verifyLoginSuccess() {
    await expect(this.header).toHaveText("Secure Area");
    await expect(this.successMessage).toContainText("secure area");
    await expect(this.logoutButton).toBeVisible();
  }
}