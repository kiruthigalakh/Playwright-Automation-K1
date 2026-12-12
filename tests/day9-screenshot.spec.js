

import {test, expect} from "@playwright/test"

test("Take Visible Page" , async ({page}) => {

//browser

await page.goto('https://www.amazon.in/')

//wait
await page.waitForSelector('[id="twotabsearchtextbox"]')

//screenshot

await page.screenshot( {path : 'images/' + 'visiblePage.png'} )
})

test("Take Particular Page" , async ({page}) => {

//browser

await page.goto('https://www.amazon.in/')

//wait
await page.locator('[id="twotabsearchtextbox"]').waitFor()

//screenshot

await page.locator('[class="nav-logo-base nav-sprite"]').screenshot({path : 'images/' + 'portionPage.png'} )
})

test("Take full Page" , async ({page}) => {

//browser

await page.goto('https://www.amazon.in/')

//wait
await page.waitForTimeout(5000)

//screenshot

await page.screenshot( {path : 'images/' + 'fullPage.png', fullPage : true} )

})

//video recording


test("Take Video Record" , async ({page}) => {

//browser

await page.goto('https://www.amazon.in/')

//wait
await page.waitForSelector('[id="twotabsearchtextbox"]')

//fill


await page.locator('[id="twotabsearchtextbox"]').fill('mobiles')
await page.keyboard.press('Enter')

//wait
await page.waitForTimeout(5000)

//close
await page.close()

//video record

await page.video().saveAs("images/test-video-wbm") //mp4


})