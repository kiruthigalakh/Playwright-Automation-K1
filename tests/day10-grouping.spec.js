

import {test} from "@playwright/test"

test.describe('Login Functionality' , async() =>{


test("Test 1", async () => {
    console.log('Login with Valid')
})

test("Test 2", async () => {
    console.log('Login with Unvalid')
})
})

test.describe.parallel('Search Functionality' , async() =>{


test("Test 3", async () => {
    console.log('Search with Valid')
})

test("Test 4", async () => {
    console.log('Search with Unvalid')
})
})

//npx playwright test day10-grouping.spec.js --headed --project=chromium