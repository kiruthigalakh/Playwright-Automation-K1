

import {test , expect, chromium, firefox, webkit} from "@playwright/test"


test("Handling Multiple Windows/Tabs", async ({}) =>{

const browser = await chromium.launch({slowMo : 1200, channel : 'msedge'})
const context = await browser.newContext({ Permissions : []})

const page1 = await context.newPage()

await page1.goto('https://practicetestautomation.com/practice-test-login/')

await page1.locator('[id="username"]').fill('student')
await page1.locator('[id="password"]').fill('Password123')
await page1.locator('[id="submit"]').click()
await expect(page1.locator('.post-title')).toHaveText('Logged In Successfully')

const page2 = await context.newPage()

await page2.goto('https://www.saucedemo.com/')

await page2.locator('[id="user-name"]').fill('standard_user')
await page2.locator('[id="password"]').fill('secret_sauce')
await page2.locator('[name="login-button"]').click()

await expect(page2).toHaveURL(/inventory/)


})
test.only("Handling Related Tab", async ({browser}) => {

//context

const context = await browser.newContext()

//page

const page = await context.newPage()

//launch browser

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

//wait
await page.waitForSelector('text=OrangeHRM, Inc')

const [newPage] = await Promise.all([
    context.waitForEvent('page') ,
    page.locator('text=OrangeHRM, Inc').click()

])
//wait
await newPage.waitForLoadState()



//close popup
await
 newPage.click('//button[not(@id="CybotCooliebotBannerCloseButtonE2E") and @aria-label="Close banner"]')

 //fill
 await newPage.locator('[name="EmailHomePage"]').fill('raviteja786@gmail.com')

//click

await newPage.locator('onclick="buttonClick()"]').click()

//backward
await newPage.goBack()

//forward

await newPage.goForward()

//refresh

await page.bringToFront()

//username & password

await page.getByPlaceholder('Username').fill('Admin')
await page.getByPlaceholder('Password').fill('admin123')
await page.getByRole('button' , {name : ' Login '}).click()


})

