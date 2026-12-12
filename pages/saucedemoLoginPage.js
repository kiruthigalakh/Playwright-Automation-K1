
export class SauceLogin {
    constructor(page){
        this.page = page
        this.userName = '[id="user-name"]'
        this.passWord='[id="password"]'
        this.loginBtn='[id="login-button"]'
        this.errorMsg='[data-test="error"]'
    }
async navigate(){
    await this.page.goto('https://www.saucedemo.com/')
}
async enterUsername(user){
    await this.page.locator(this.userName).fill(user)

}

async enterPassword(pass){
    await this.page.locator(this.passWord).fill(pass)

}
async clickLoginBtn(){
    await this.page.locator(this.loginBtn).click()


}

async loginCredenatials(user, pass){
    await this.enterUsername(user)
    await this.enterPassword(pass)
    await this.clickLoginBtn()
}

    }



//async verify Dashboard(){
//await this.page.locator().fill()
//}

    