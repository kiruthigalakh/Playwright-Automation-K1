


import {test, expect} from "@playwright/test"

test('Handling Fill & Sequential text' , async function({page}){

//browser

await page.goto('https://testautomationpractice.blogspot.com')

//wait

await page.waitForLoadState()

//fill

await page.locator('[id="name"]').fill('Raviteja')

//hardwait

await page.waitForTimeout(3000)

//sequential

await page.locator('//input[@id="email"]').pressSequentially('raviteja786@gmail.com')


//hard wait

await page.waitForTimeout(3000)



})

test('Handling Radio & heckboxes' , async function({page}){

await page.goto('http://testautomationpractice.blogspot.com/')

//radio

await page.locator('css=[id="male"]').check()


//assertion

await expect(page.locator('[id="male"]')).toBeChecked()

//single checkbox

await page.locator('xpath=//input[@id="sunday"]').check()

//assert

expect(await page.locator('xpath=//input[@id="sunday"]').isChecked()).toBeTruthy

    
})

test.only('Handling Radio & Checkboxes' , async function({page}){
await page.goto('http://testautomationpractice.blogspot.com/')

//expect(await page.locator('xpath=//input[@id="sunday"]')isChecked())

//multiple checkboxes

const targets = [

page.locator('[id="tuesday"]') , page.locator('#thursday') ,

page.locator('input#saturday')

]

for (const element of targets) {
await element.check()
await expect(element).toBeChecked()
await page.waitForTimeout(1000)

}
//Unselect

for (const element of targets) {
await element.uncheck()
await expect(element).not.toBeChecked()
await page.waitForTimeout(1000)

}


})