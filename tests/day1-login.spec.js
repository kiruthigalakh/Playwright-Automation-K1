


import { test , expect } from  "@playwright/test"

test("SauceDemo Login Functionality" , async function ({page}){

//browser

await page.goto('https://www.saucedemo.com/')

//username & Password

await page.locator('[id="user-name"]').fill('standard_user')
await page.locator('[name="password"]').fill('secret_sauce')


//login button

await page.locator('[class="submit-button btn_action"]').click()

//wait

await page.waitForURL('https://www.saucedemo.com/inventory.html')

//print the products

const prodNames = await page.locator('[data-test="inventory-item-name"]').allTextContents()
console.log(prodNames)

//Approach - 2

const prodText = await page.$$('data-test="inventory-item-name"]')

for (const element of prodText) {
    const txt = await element.textContent()
    console.log(txt)
}
})












































// npx playwright test day1-login.spec.js --headed --project=chromium





