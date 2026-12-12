

import { test, expect} from "@playwright/test";


test("Handling Built in Loacators" , async function({page}) {
  
    //browser

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

//verify image logo - ALT Text

const logo = page.getByAltText('company-branding')

//username - placeholder

await page.getByPlaceholder('Username').fill('Admin')


//password - placeholder

await page.getByPlaceholder('Password').fill('admin123')


//login Btn - Role

await page.getByRole('button' , {name : ' Login '}).click()


//Hardwait

await page.waitForTimeout(3000)


//Label

await expect(page.getByLabel('Sidepanel')).toBeVisible()

//Text

const username = await page.locator('.oxd-userdropdown').textContent()
console.log(username)
await expect(page)

//Title 

await page.getByTitle('Help').click


//Test Id

//kindly refer this in official site of https://www,playwright.dev









})