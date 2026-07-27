import { test, expect } from '@playwright/test'
import { GoldiProfilePage } from '../../page-objects/GoldiProfilePage'

test.describe("Personal Account Positive And Negative Scenario", () => {
    let goldiProfilePage: GoldiProfilePage

    test.beforeEach(async ({ page }) => {
        goldiProfilePage = new GoldiProfilePage(page)
        await goldiProfilePage.visit()
    })

    test("checking when profile fields are empty", async ({ page }) => {
        await goldiProfilePage.login('0689457686', 'I7OvxD')
       
        await expect(goldiProfilePage.ordersHeader).toBeVisible()
        await expect(goldiProfilePage.ordersHeader).toContainText('Мої замовлення')

        await expect(goldiProfilePage.settingsTab).toBeVisible()
        await expect(goldiProfilePage.settingsTab).toContainText('Налаштування')

        await goldiProfilePage.upDateProfileInfo('Гоцуляк', 'Kyiv')
    }) 
})