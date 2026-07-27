import { expect, Locator, Page } from '@playwright/test'

export class GoldiProductPage {
    readonly page: Page 
    readonly productTitle: Locator 
    readonly checkoutButton: Locator 
    readonly wishlistBtn: Locator 
    readonly wishlistCounter: Locator

    constructor(page: Page) {
        this.page = page 
        this.productTitle = page.locator('h1[itemprop="name"]')
        this.checkoutButton = page.locator('#sidebarCart')
        this.wishlistBtn = page.locator('div.heart').first()
        this.wishlistCounter = page.locator('#header').locator('.wishlistCounter') 
    }

    async visit() {
        await this.page.goto(
            'https://goldi.ua/product/podovzena-zinoca-futbolka-z-opusenimi-plecima-ta-visivkou-logo-2?offer=187008'
        )
    }

    async addToCart(size: string) {
        await this.page.getByRole('button', { name: size, exact: true}).click()
        await this.page.getByText('Додати в кошик').click()
    }

    async addToWishlist() {
        await this.wishlistBtn.click()
    }


}