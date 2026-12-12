
//common action like click , fill, check,....
import { expect } from "@playwright/test"


export class BasePage {

    constructor(page){

        this.page = page
    }
// Action

    async click(selector){

        await this.page.locator(selector).click()

    }

    async fill(selector, value){
             await this.page.locator(selector).fill(value)

    }
    async check(selector){
        await this.page.locator(selector).check()         
        
    }

   // async textContent(selector){
//await this.page.locator(selector).textContent()
//
    //}

   // async allTextContents(selector){

 //       await this.page.locator(selector).allTextContents()
   // }
   
    //scroll
    async scroll(selector){
        await this.page.locator(selector).scrollIntoViewIFNeeded()
    }
//wait
async waitForLocator(selector){
    await this.page.locator(selector).waitFor()

}
async waitForSelector(selector){

    await this.page.waitForSelector(selector)
}

async waitForTimeout(timeout){
await this.page.waitForTimeout(timeout)

}
//Assertions

async isVisible(selector){
await expect(this.page.locator(selector)).toBeVisible()

}
async isChecked(selector){
    await expect(this.page.locator(selector)).toBeChecked()
}
async toHaveTitle(title){
    await expect(this.page).toHaveTitle(title)
    
}





async toHaveURL(url){
    await expect(this.page).toHaveURL(url)
}
}