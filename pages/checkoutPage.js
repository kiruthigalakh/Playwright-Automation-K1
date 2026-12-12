export class checkoutPage{

    constructor(page) {
        this.page = page;

        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.postalCode = page.locator('#postal-code');
        this.continueBtn = page.locator('#continue');
        

    async fillDetails() {

        await this.firstName.fill('Kiruthiga');
        await this.lastName.fill('lakshmi');
        await this.postalCode.fill('625020');
        await this.continueBtn.click();
    }

    
}
}