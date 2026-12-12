import {test , expect} from "@playwright/test"

test("Handling Date Picker" , async ({page}) =>{

    //browser

    await page.goto('https://testautomationpractice.blogspot.com/')


await page.locator('[id= "datepicker"]').scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)

//open the dates

await page.locator('[id="datepicker"]').fill("10/11/2027")


await page.waitForTimeout(2000)


let month = "November"
let date = "10"
let year = "2030"

while(true){
let currentMonth = await page.locator('[class="ui-datepicker-month"]').textContent()

let currentYear = await page.locator('.ui-datepicker-year').innerText()

if(currentMonth === month && currentYear === year){

    break
}

await page.click('//span[text()="Next"]')
// await page.locator('//span[text()="Prev"]').click()


}
await page.waitForTimeout(4000)

//select a date

await page.locator(`//a[@class="ui-state-default" and @data-date="${date}"]`).click()
await page.waitForTimeout(4000)








})