import { test, expect } from '@playwright/test'
import { LoginPage } from '../../page-objects/LoginPage'
import { HomePage } from '../../page-objects/HomePage'
import { AbstractPage } from '../../page-objects/AbstractPage'

test.describe.parallel.only("Login / logout Flow", () => {
    let loginPage: LoginPage
    let homePage: HomePage 
   

    // Before Hook
    test.beforeEach(async ({ page }) => { 
        loginPage = new LoginPage(page)
        homePage = new HomePage(page)

        await homePage.visit() 
    })

    // Negative Scenario 
    test("Negative Scenario for login", async ({ page }) => {
        await homePage.clickOnSignIn()
        await loginPage.login('invalid username', 'invalid password')
        await loginPage.wait(3000)
        await loginPage.assertErrorMessage()
    })
    
    // Positive Scenario 
    test("Positive Scenario for login + logout", async ({ page }) => {
        await homePage.clickOnSignIn() 
        await loginPage.login('username', 'password')

        await page.waitForTimeout(3000)
        await page.goto('http://zero.webappsecurity.com/bank/account-summary.html')

        const accountSummaryTab = await page.locator('#account_summary_tab')
        await expect(accountSummaryTab).toBeVisible()

        await page.goto('http://zero.webappsecurity.com/logout.html')
        await expect(page).toHaveURL('http://zero.webappsecurity.com/index.html')
    })
})