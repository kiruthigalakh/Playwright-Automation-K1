import { test, expect } from '@playwright/test';

test('Search movie in TicketNew website', async ({ page }) => {

    // browser
    await page.goto('https://ticketnew.com/movies/chennai')

   //wait
   
   await page.waitForTimeout(3000)
    console.log('Page Title:', await page.title())

 

    const searchBox = page.locator('input[type="search"]').first()

   
    await searchBox.waitFor({ state: 'visible', timeout: 15000 })
    await searchBox.fill('ram')

    //search input value
    await expect(searchBox).toHaveValue('Ramayana')

    console.log('Search text:', await searchBox.inputValue())

    //  Wait 
    await page.waitForTimeout(3000)

   
    const movres = page.locator('a:visible')

    console.log('Visible links:', await movres.allTextContents())

     await page.getByText('Tamil', { exact: true }).click()

     const tamilrad = page.getByRole('radio', { name: 'Tamil' })

    if (await tamilrad.count() > 0) {
        await expect(tamilrad).toBeChecked()
    }
 await page.getByRole('button', { name: 'Proceed' }).click()

 await expect(page.getByText('Select movie language')).toBeHidden()

})