import { test, expect } from '@playwright/test'
import { GoldiProductPage } from '../../page-objects/GoldiProductPage'

test.describe("Specific Product Page", () => { 
    let goldiProductPage: GoldiProductPage

    test.beforeEach(async ({ page }) => {
        goldiProductPage = new GoldiProductPage(page)
        await goldiProductPage.visit()
    })

    test("Check product details and price", async ({ page }) => {
        await expect(goldiProductPage.productTitle).toBeVisible()
        await expect(goldiProductPage.productTitle).toHaveText(
            'Подовжена жіноча футболка з опущеними плечима та вишивкою лого'
        )
    })

    test("Add Product to cart", async ({ page }) => {
        await goldiProductPage.addToCart('S')
        await expect(goldiProductPage.checkoutButton).toBeVisible()
    })

    test("Add Product to wishlist", async ({ page }) => {
       await goldiProductPage.addToWishlist()
       await expect(goldiProductPage.wishlistCounter).toHaveText('1')
       
    })
})