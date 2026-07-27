import { expect, Locator, Page } from '@playwright/test'

export class GoldiLoginPage {
    readonly page: Page
    readonly enterPopupBtn: Locator 
    readonly authTabBtn: Locator
    readonly usernameInput: Locator
    readonly passwordInput: Locator
    readonly submitButton: Locator
    readonly myOrdersHeader: Locator
    readonly errorMessage: Locator 

    constructor(page: Page) {
        this.page = page 
        this.enterPopupBtn = page.locator('#header a[href="#enter-popup"]')
        this.authTabBtn = page.locator('.modaal-container a[href="#auth"]')
        this.usernameInput = page.locator('#loginform-username')
        this.passwordInput = page.locator('#loginform-password')
        this.submitButton = page.locator('button.login-button')
        this.myOrdersHeader = page.locator('#my-orders h2')
        this.errorMessage = page.locator('#loginform-username').locator('..').locator('.help-block')
    }

    async visit() {
        await this.page.goto('https://goldi.ua/')
    }

    async login(username: string, password: string,) {
        await this.enterPopupBtn.click()
        await this.authTabBtn.click()
        await this.usernameInput.fill(username)
        await this.passwordInput.fill(password)
        await this.submitButton.click()
    }

    async assertErrorMessage() {
        await expect(this.errorMessage).toBeVisible()
        await expect(this.errorMessage).toHaveText(
            'Невірний номер телефону.'
        )
    }
}

