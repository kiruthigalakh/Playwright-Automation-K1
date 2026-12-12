

import {test, expect} from "@playwright/test"
const path = require('path')
test("Handling Download Afile" , async ({page}) => {

//browser

await page.goto('https://demoqa.com/upload-download')

//event

const [downloadFile] = await Promise.all( [page.waitForEvent('download') , 
    page.locator('[id="downloadButton"]').click()
])

//Re store

const fulFileName = await downloadFile.suggestedFilename()//fulfilename

const fileName = path.basename(fulFileName, fileExtension) //extension name

console.log("File Extension :" , fileExtension)// file basename
console.log("File Name is :" fileName)

await expect (fileExtensions).tobe(".jpeg")
await downloadFile.saveAs('C:/Users/everg/Downloads/' + fulFileName) //saved path
})

//npx playwright test day7-download.spec.js --headed --project=chromium