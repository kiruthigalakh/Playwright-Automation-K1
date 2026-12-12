

import {test , expect} from "@playwright/test";
import { SauceLogin } from "../../pages/saucedemoLoginPage";
import { userData } from "../../test-Data/testData1.json";
test("validate saucedemo Login functionality", async ({page}) => {


let login = new SauceLogin(page)
await login.navigate()
await login.loginCredenatials(userData[0].username, userData[0].password)

})
