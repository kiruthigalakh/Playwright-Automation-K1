

const { expect } = require('@playwright/test')

export class saucecartpage {

    constructor(page) {
        this.page = page;

        this.cartProducts =
            page.locator('.inventory_item_name')

        this.checkoutBtn =
            page.locator('#checkout')
    }

    async verifyProducts(prod1, prod2) {

        const items = await this.cartProducts.allTextContents()

        console.log(items);

        expect(items).toContain(prod1)
        expect(items).toContain(prod2)

        await expect(
            this.page.locator('.cart_item')
        ).toHaveCount(2)
    }

    async clickCheckout() {
        await this.checkoutBtn.click()
    }
}




