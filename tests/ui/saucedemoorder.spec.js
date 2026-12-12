const { test } = require('@playwright/test')

const LoginPage = require('../pages/sauceloginpage')
const ProductsPage = require('../pages/saucepro')
const CartPage = require('../pages/saucecartpage')
const CheckoutPage = require('../pages/saucecheckoutpage')
const CompletePage = require('../pages/saucecompletepage')

test('Sauce Demo', async ({ page }) => {

    const loginPage = new LoginPage(page)
    const productsPage = new ProductsPage(page)
    const cartPage = new CartPage(page)
    const checkoutPage = new CheckoutPage(page)
    const completePage = new CompletePage(page)

    // Login
    await loginPage.navigate()
    await loginPage.login('standard_user', 'secret_sauce')

    // Products
    await productsPage.printProducts()

    // Sort
    await productsPage.sortByLowToHigh()

    // Add Products
    const selectedProducts =
        await productsPage.addThififpro()

    // Cart
    await productsPage.openCart()

    await cartPage.verifyProducts(
        selectedProducts.thirProduct,
        selectedProducts.fifProduct
    );

    // Checkout
    await cartPage.clickCheckout()

    await checkoutPage.fillDetails()

    await checkoutPage.finishOrder()

    // Success
    await completePage.verifyOrderSuccess()

    // PDF
    await completePage.downloadPDF()

    // Logout
    await completePage.logoutApplication()
})