


import {test, expect} from "@playwright/test"

test("Handling Keyboard Actions" , async ({page}) => {

//browser

await page.goto('https://testautomationpractice.blogspot.com')

//fill
await page.locator('[id="name"]').fill("Ravijeja")

await page.waitForTimeout(2000)

await page.keyboard.press('Control+KeyA')


await page.waitForTimeout(2000)


//copy the  text

await page.keyboard.press('Control+KeyC')

await page.waitForTimeout(2000)

//move to text

await page.keyboard.down('Tab')
await page.keyboard.up('Tab')

await page.waitForTimeout(2000)


})

test("Mouse Over Actions" , async ({page}) => {

//browser

await page.goto('https://testautomationpractice.blogspot.com')

//scroll

await page.mouse.wheel(0, 800)
await page.waitForTimeout(2000)

//hover

await page.locator('[class="dropbtn"]').hover()
await page.waitForTimeout(2000)

//Laptop
await page.locator('//a[text()="Laptops"]').click()
await page.waitForTimeout(2000)
})





test("Mouse Double Actions" , async ({page}) => {

//browser

await page.goto('https://testautomationpractice.blogspot.com')

//scroll

await page.mouse.wheel(0, 1000)
await page.waitForTimeout(2000)

//clear

await page.locator('[id="field1"]').clear()
await page.waitForTimeout(2000)

//fill
await page.locator('[id="field"]').pressSequentially('Ravi')
await page.waitForTimeout(2000)

//Double Click


await page.locator('text = Copy Text').dblclick()
await page.waitForTimeout(2000)


})



test("handle Right Click" , async ({page}) => {

//browser

await page.goto('https://testautomationpractice.blogspot.com')

//right
await page.locator('[id="ti6dpd"]').click({button : 'right'})

await page.waitForTimeout(2000)


})

test("Mouse Drag and drop" , async ({page}) => {

//browser

await page.goto('https://testautomationpractice.blogspot.com')

//scroll

await page.evaluate(() => window.scrollBy(0,1500))
await page.waitForTimeout(2000)

//source

const source=page.locator('[id="draggable"]')

//target

const target=page.locator('[id="droppable"]')


//Approach1

await page.dragAndDrop('[id="draggable"]' , '[id="droppable"]')


await page.waitForTimeout(2000)

//approach2
await source.dragTo(target)



await page.waitForTimeout(2000)
})

// npx playwright test day8-keymouse.spec.js --headed --project=chromium
