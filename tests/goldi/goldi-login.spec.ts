import { test, expect } from '@playwright/test'
import { GoldiLoginPage } from '../../page-objects/GoldiLoginPage'

test.describe("Positive and negative login", () => {
    let goldiLoginPage: GoldiLoginPage

    test.beforeEach(async ({ page }) => {
        goldiLoginPage = new GoldiLoginPage(page)

        await goldiLoginPage.visit()
    })

    test("Positive for login", async ({ page }) => {
        await goldiLoginPage.login('0689457686', 'I7OvxD')

        await expect(goldiLoginPage.myOrdersHeader).toBeVisible()
        await expect(goldiLoginPage.myOrdersHeader).toContainText('Мої замовлення')
    })

    test("Negative for login", async ({ page }) => {
        await goldiLoginPage.login('00689457686', 'I7OvxD')
        await goldiLoginPage.assertErrorMessage()
    }) 
})