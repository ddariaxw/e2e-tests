import { expect, Locator, Page } from '@playwright/test'

export class GoldiCatalogPage {
    readonly page: Page 
    readonly productCarts: Locator
    readonly searchButton: Locator
    readonly searchInput: Locator
    readonly minPriceInput: Locator
    readonly maxPriceInput: Locator
    readonly filterDrop: Locator 
    readonly filterButton: Locator 


    constructor(page: Page) {
        this.page = page 
        this.productCarts = page.locator('.layout-box__card')
        this.searchButton = page.locator('a.search-button')
        this.searchInput = page.locator('input[type="search"]')
        this.minPriceInput = page.locator('#minPrice')
        this.maxPriceInput = page.locator('#maxPrice')
        this.filterDrop = page.locator('#filterDrop')
        this.filterButton = page.locator('#filterButton')
    }

    async visitHome() {
        await this.page.goto('https://goldi.ua/')
    }

    async visitCatalog() {
        await this.page.goto('https://goldi.ua/catalog/zinocij-odag')
    }

   async clickSearchButton() {
    await this.searchButton.click()
   }

   async searchProduct(keyword: string) {
    await this.searchButton.click()
    await this.searchInput.fill(keyword)
    await this.searchInput.press('Enter')
   }

   async applyFilter(categoryName: string, minPrice: string, maxPrice: string, size: string) {
    await this.filterDrop.click()
    await this.page.locator('label', { hasText: categoryName }).click()
    await this.minPriceInput.fill(minPrice)
    await this.maxPriceInput.fill(maxPrice)
    await this.page.locator('.filter__title', { hasText: 'Розмір' }).click()
    await this.page.locator(`input[data-name="filter"][data-value="${size}"]`).click()
    await this.filterButton.click()
   }
}