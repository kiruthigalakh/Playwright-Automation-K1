

import {test, expect} from "@playwright/test"

test("Handling file Uploading" , async ({page}) => {

//browser

await page.goto('https://testautomationpractice.blogspot.com')

// scroll
await page.locator('text=Upload Files').scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)


//single file

await page.locator('[id="singleFileInput"]')
.setInputFiles('C:Users/rebel/OneDrive/Documents/Trendnologies-Reports/Daily_Reports.xlsx')


//wait

await page.waitForTimeout(3000)

//multiple files

await page.locator('[id="multipleFilesInput"]')
.setInputFiles([
'C:/Users/rebel/Downloads/Kayalvizhi_QA-Resume.pdf' ,
'C:/Users/rebel/Downloads/JS_Day-1.txt'

])

await page.waitForTimeout(5000)








})