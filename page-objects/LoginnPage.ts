import { expect, Locator, Page } from '@playwright/test'

export class LoginnPage {
readonly page: Page 
readonly emailInput: Locator 
readonly passwordInput: Locator 
readonly loginButton: Locator 
readonly errorMessage: Locator 

constructor(page: Page) {
    this.page = page 
    this.emailInput = page.locator('[data-qa="login-email"]')
    this.passwordInput = page.locator('[data-qa="login-password"]')
    this.loginButton = page.locator('[data-qa="login-button"]')
    this.errorMessage = page.locator('form p[style="color: red;"]')
  }

  async visit() {
    await this.page.goto('https://automationexercise.com/login')
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email)
    await this.passwordInput.fill(password)
    await this.loginButton.click()
  }

  async assertsErrorMessage() {
    await expect(this.errorMessage).toContainText(
        'Your email or password is incorrect!'
    )
  }

}