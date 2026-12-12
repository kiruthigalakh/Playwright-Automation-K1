

import {test, expect} from "@playwright/test"

test("Handling frames" , async ({page}) => {

//browser

await page.goto('https://ui.vision/demo/webtest/frames/')

// count of frames
const framesCount = page.frames()
console.log("Frames Count is :", framesCount.length)
await page.waitForTimeout(3000)


//1  frame
await page.frameLocator('[src="frame_1.html"]').locator('[name="mytext1"]').fill('Playwright')

await page.waitForTimeout(3000)





//2 Iframe
await page.frameLocator('[src="frame_3.html"]').frameLocator('iframe').locator('[class="AB7Lab Id5V1"]').nth(1).click()

await page.waitForTimeout(3000)


await page.frameLocator('[src="frame_3.html"]').frameLocator('iframe').locator('[class="uHMk6b fsHoPb"]').first().click()

await page.waitForTimeout(3000)




})