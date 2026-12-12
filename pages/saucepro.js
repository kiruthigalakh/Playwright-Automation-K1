

const { expect } = require('@playwright/test')

export class saucepropage {

    constructor(page) {
        this.page = page;

        this.products = page.locator('.inventory_item_name')
        this.sortDropdown = page.locator('.product_sort_container')
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    async printProducts() {

        const productNames =
            await this.products.allTextContents();

        productNames.forEach((name, index) => {
            console.log(`${index + 1}. ${name}`)
        });

        console.log(`Product Count: ${productNames.length}`)

        expect(productNames.length).toBe(6)

         console.log('Product is counted')
        return productNames;
    }

    async sortByLowToHigh() {

        await this.sortDropdown.selectOption('lowtohigh')
                await this.page.waitForTimeout(2000)
    }

    async addThififpro() {

        const productNames =
            await this.products.allTextContents()

        const thirProduct = productNames[2]
        const fifProduct = productNames[4]

        console.log('Selected Product1:', thirProduct)
        console.log('Selected Product2:', fifProduct)

        const addButtons =
            this.page.locator('button:has-text("Add to cart")')

        await addButtons.nth(2).click()
        await addButtons.nth(4).click()

        return {
            thirProduct,
            fifProduct
        };
    }

    async openCart() {
        await this.cartIcon.click()
    }
}

