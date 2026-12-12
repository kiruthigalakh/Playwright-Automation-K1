

import {test, expect} from "@playwright/test"

test("Handling Simple Alert" , async ({page}) => {

//browser

await page.goto('https://testautomationpractice.blogspot.com')

// scroll
await page.locator('[id="ConfirmBtn"]').scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)

//simple
page.on('dialog' , async (a)  => {

expect(a.type()).toEqual('alert')

expect(a.message()).toContain('Iam an alert box!')
await page.waitForTimeout(1500)
await a.accept()
})

await page.locator('[id="alertBtn"]').click()
//wait

await page.waitForTimeout(2000)




})



//npx playwright test day6-Dialog.spec.js --headed --project=chromium