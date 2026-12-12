


import  {test , expect } from "@playwright/test"
import { SauceLogin } from "../../pages/saucedemoLoginPage"
import { getReadData } from "../../utils/excelReader"

test('Verifying SauceDemo Login Page', async ({page})=> {

let login = new SauceLogin(page)

const dt = await getReadData()

await login.navigate(process.env.UI_BASEURL)
await login.loginCredenatials(dt[0].USERNAME, dt[0].PASSWORD)


})