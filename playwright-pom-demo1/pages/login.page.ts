//import "Page" and "Locator" classes at compile time
import { expect, type Locator, type Page } from "@playwright/test";

export class LoginPage { //belongs to login web page in our SUT
    //Rule-1: Declare an object to Page class
    readonly page: Page;
    //Rule-2: Declare objects to "Locator" class as per number of elements in corresponding web page
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly flashMessage: Locator;
    //Rule-3: Constructor method, which takes "page" objcet from tests in future
    constructor(page: Page) {
        // Assign that "page" object to local "page" object
        this.page = page;
        // Create objects for "Locator" class using locator() method with any one of 70+ locators
        this.usernameInput = page.locator("#username");
        this.passwordInput = page.locator("#password");
        this.loginButton = page.locator("button[type='submit']");
        this.flashMessage = page.locator("#flash");
    }
    // Rule-4: Create general methods for operations and observations on elements in corresponding web page
    async launch() {
        await this.page.goto("https://the-internet.herokuapp.com/login");
        await expect(this.page).toHaveURL(/login/);
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async verifyErrorMessage() {
        await expect(this.flashMessage).toContainText("invalid");
    }
}
