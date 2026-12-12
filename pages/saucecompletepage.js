const { expect } = require('@playwright/test');

export class saucecompletepage{

    constructor(page) {
        this.page = page

        this.successMessage =
            page.locator('.complete-header')

        this.menu =
            page.locator('#react-burger-menu-btn')

        this.logout =
            page.locator('#logout_sidebar_link')
    }

    async verifyOrderSuccess() {

        await expect(this.successMessage)
            .toHaveText('Thank you for your order!')

        console.log(
            await this.successMessage.textContent()
        );
    }

    async downloadPDF() {

        await this.page.pdf({
            path: 'OrderConfirmation.pdf',
            format: 'A4'
        });

        console.log('PDF Generated Successfully')
    }

    async logoutApplication() {
        await this.menu.click()
        await this.page.waitForTimeout(1000)
        await this.logout.click()
    }
}

