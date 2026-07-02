import { test, expect } from "@playwright/test"
import { Login2Page } from "../../page-objects/Login2Page"

test.describe("Login / Logout Flow", () => {
    let login2Page: Login2Page

    test.beforeEach(async ({ page }) => {
        login2Page = new Login2Page(page)
        await login2Page.navigate()
       
    })
 
    test('Negativ Scenario', async ({ page }) => {
        await login2Page.Login('username', 'password')
        await login2Page.assertErrorMessage()  
    })
})



