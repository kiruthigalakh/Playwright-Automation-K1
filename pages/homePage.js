

import { BasePage } from "../utils/helper";



export class HomePage extends BasePage{
constructor(page){

   super(page)
this.monitorNavLink = '//a[text()="Monitors"]'
this.laptopNavLink = '//a[text()="Laptops"]'
this.phoneNavLink = '//a[text()="Phones"]'
this.ProductsLinkText = '[class="hreftech"]'
this.addtoCartBtn= 'text=Add to cart'
this.carNavLink = '[id="cartur"]'

}
async printProducts(){

    console.log('----Monitor----')
await this.click(this.monitorNavLink)
await this.waitForTimeout(2000)
const allText1 = await this.page.$$(this.ProductsLinkText)
for(const element of allText1){
    const  txt= await elements.textContent()
  console.log(txt)
}

 console.log('----Laptop----')
await this.click(this.laptopNavLinkNavLink)
await this.waitForTimeout(2000)
const allText2 = await this.page.$$(this.ProductsLinkText)
for(const element of allText2){
    const  txt= await elements.textContent()
  console.log(txt)
}

 console.log('----Phones----')
await this.click(this.phoneNavLinkNavLink)
await this.waitForTimeout(2000)
const allText3 = await this.page.$$(this.ProductsLinkText)
for(const element of allText3){
    const  txt= await elements.textContent()
  console.log(txt)
}





}



}

