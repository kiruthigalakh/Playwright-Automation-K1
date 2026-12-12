

import {test, expect} from "@playwright/test"

test("Handling Web Table" , async ({page}) => {

//browser

await page.goto('https://testautomationpractice.blogspot.com')

// Pagination Table
await page.locator('[id="productTable"]').scrollIntoViewIfNeeded()
await page.waitForTimeout(3000)

// colunn and Row Count

const columnCount = page.locator('[id="productTable"] > thead > tr > th')
   
const rowsCount = page.locator('//table[@id="productTable"]//tbody//tr')

console.log("columnCount : " + await columnCount.count())

console.log("rowsCount : ", await rowsCount.count())

//select a product

const selectProd1 = rowsCount.filter( { has : page.locator('td') , hasText : "Tablet" , visible : true })
await selectProd1.locator('input').check()
await page.waitForTimeout(3000)

//2 select mulitple products

async function multiProd(prodName){
const selectProd2 = rowsCount.filter( { has : page.locator('td') , hasText : "Tablet" , visible : true })
await selectProd2.locator('input').check()
    
}
await multiProd("Smartphone")
await multiProd("Wireless Earbuds")
await page.waitForTimeout(3000)

//3 Print products name

for(let i=0; i < rowsCount.count(); i++){    //i{0} < rows{5}

    const tds = await rowsCount.nth(i).locator('td')
for (let j=0; j < await tds.count() ; j++ ) {   //j{0} < columns{20}

    const txt = await tds.nth(j).textContent() //td[j]
    console.log(txt)



}
// 4 Print all prodeucts name

const pagesCount = page.locator('[id="pagination"] li a')

for(let k=0; k < await pagesCount.count() ; k++){    //k{0} < pages{4}

    if( k > 0 ){

await pagesCount.nyh(k).click()

    }

const productsText = await page.$$('//table[@id= "productTable"]//tbody//tr//td')

for(const element of productsText){
const txt = await element.textContent()
console.log(txt)


}

}




}



























})