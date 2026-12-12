

import { test , expect } from  "@playwright/test"

test("demo blance Launch" , async function ({page}){

//browser
// Launch the given browser URL 
await page.goto('https://www.demoblaze.com/')


// Click on Login then use the credentials 


//username & Password
await page.locator('#login2').click()

await page.locator('[id="loginusername"]').fill('Raviteja18')
await page.locator('[id="loginpassword"]').fill('Trend@123')


//login button

await page.locator('button[onclick="logIn()"]').click()


//wait

await page.waitForTimeout(3000)

await expect(page.locator('[id="nameofuser"]')).toContainText('Raviteja18')
console.log('Login successful')









//Print the visible products text

await page.waitForURL('https://www.demoblaze.com/')


const prod = page.locator('["class="card-title"]')

    const productCount = await products.count()

    console.log('Total Prod:', productCount)

    for (let i = 0; i < productCount; i++) {
        console.log(await products.nth(i).innerText())
    }






//Select a product and verify the URL

    await page.getByText('Sony xperia z5').click()

    await expect(page).toHaveURL('https://www.demoblaze.com/prod.html?idp_=1')

    console.log('Product URL:', page.url())

    await expect(page.locator('.name')).toHaveText('Sony xperia z5')

    console.log('Sony xperia z5 successfully completed')









//Place the add to cart selected product and handle alert

 await page.locator('.card-title a').filter({ hasText: 'Sony xperia z5' }).click()

 
        page.once('dialog', async dialog => {
        console.log('Alert Message:', dialog.message())
        await dialog.accept()
    })
  await page.locator('text=Add to cart').click()

    await page.waitForTimeout(2000)

})
    await page.locator('.btn-success').click()








    

    //  Select cart option and verify the navigation page

    await page.locator('#cartur').click()

    await expect(page).toHaveURL('https://www.demoblaze.com/prod.html?idp_=1#')

    console.log('Navigated to Cart page successfully')

   

    




























//npx playwright test playass1.spec.js --headed --project=chromium 