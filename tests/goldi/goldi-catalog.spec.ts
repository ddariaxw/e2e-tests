import { test, expect } from '@playwright/test'
import { GoldiCatalogPage } from '../../page-objects/GoldiCatalogPage'

test.describe("Catalog", () => {
    let goldiCatalogPage: GoldiCatalogPage

    test.beforeEach(async ({ page }) => {
        goldiCatalogPage = new GoldiCatalogPage(page)
        await goldiCatalogPage.visitHome()
    })

    test("Product Listing", async ({ page }) => {
        await goldiCatalogPage.visitCatalog()
    
        await expect(goldiCatalogPage.productCarts.first()).toBeVisible()
        const cout = await goldiCatalogPage.productCarts.count()
        expect(cout).toBeGreaterThan(0) 
    })

    test("Icon Search", async ({ page }) => {
        await goldiCatalogPage.visitHome()
        await goldiCatalogPage.searchProduct('сукня')

        await expect(page).toHaveURL(/.*search.*/)

        const results = page.locator('.layout-box__card')
        await expect(goldiCatalogPage.productCarts.first()).toBeVisible()
    })

    test("Filter", async ({ page }) => {
        await goldiCatalogPage.visitCatalog()
        await goldiCatalogPage.applyFilter('Костюми', '500', '2000', 's')
    })
})