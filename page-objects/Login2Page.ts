import { expect, Locator, Page } from '@playwright/test'

export class Login2Page {
    readonly page: Page
    readonly username: Locator
    readonly password: Locator
    readonly loginButton: Locator
    readonly errorMessage: Locator

    constructor(page: Page) {
        this.page = page 
        this.username = page.locator('#user-name')
        this.password = page.locator('#password')
        this.loginButton = page.locator('#login-button')
        this.errorMessage = page.locator('[data-test="error"]')
    }

    async navigate() {
        await this.page.goto('https://www.saucedemo.com/')
    }

    async Login(username: string, password: string) {
        await this.username.fill('username')
        await this.password.fill('password')
        await this.loginButton.click()
    }

    async assertErrorMessage() {
        await expect(this.errorMessage).toContainText(
            'Epic sadface: Username and password do not match any user in this service'
        )
    }
}