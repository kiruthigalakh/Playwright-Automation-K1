

import {test , expect } from "@playwright/test"


test('verify amazon title & Url' , async function ({page})  {

    await page.goto('http://www.amazon.in/')
    

await page.waitForTimeout(3000)

const pageTitle = await page.title()

const pageUrl = await page.url()


console.log('page Title :', pageTitle)
console.log("pageUrl :", pageUrl)
  
//Assertion

await expect(page)

.toHaveTitle('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in')

  await expect(page).toHaveURL('http://www.amazon.in/')



})
