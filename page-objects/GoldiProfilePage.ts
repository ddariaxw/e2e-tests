import { expect, Locator, Page } from '@playwright/test'

export class GoldiProfilePage {
    readonly page: Page 
    readonly enterPopupBtn: Locator 
    readonly authModalBtn: Locator 
    readonly usernameInput: Locator 
    readonly passwordInput: Locator 
    readonly loginButton: Locator 
    readonly settingsHeader: Locator
    readonly ordersHeader: Locator 
    readonly settingsTab: Locator 
    readonly lastNameInput: Locator 
    readonly cityInput: Locator 
    readonly saveButton: Locator 

    constructor(page: Page) {
        this.page = page 
        this.enterPopupBtn = page.locator('#header a[href="#enter-popup"]')
        this.authModalBtn = page.locator('.modaal-container a[href="#auth"]')
        this.usernameInput = page.locator('#loginform-username')
        this.passwordInput = page.locator('#loginform-password') 
        this.loginButton = page.locator('button.login-button')
        this.ordersHeader = page.locator('#my-orders h2')
        this.settingsTab = page.locator('a[href="#settings"]')
        this.settingsHeader = page.locator('#settings h2')
        this.lastNameInput = page.locator('#accountform-last_name')
        this.cityInput = page.locator('#accountform-city')
        this.saveButton = page.locator('button', { hasText: "Зберегти зміни" })
    }

    async visit() {
        await this.page.goto('https://goldi.ua/')
    }

    async login(phone: string, pass: string) {
        await this.enterPopupBtn.click()
        await this.authModalBtn.click()
        await this.usernameInput.fill(phone)
        await this.passwordInput.fill(pass)
        await this.loginButton.click()
    }

    async upDateProfileInfo(lastName: string, city: string) {
        await this.settingsTab.click()
        await this.lastNameInput.fill(lastName)
        await this.cityInput.fill(city)
        await this.saveButton.click()
    }
}