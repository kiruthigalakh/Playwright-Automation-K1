

import {test} from "@playwright/test"


test("Test 1", async () => {
    console.log('Login')
})

test("Test 2", async () => {
    console.log('Search')
})

test("Test 3", async () => {
    console.log('Add to Cart')
})

test("Test 4", async () => {
    console.log('CheckOut')
})

test.beforeAll(async ({browser}) => {
    console.log("BeforeAll")
})

test.beforeEach(async ({browser}) => {
    console.log("BeforeEach")
})

test.afterAll(async ({browser}) => {
    console.log("AfterAll")
})

test.afterEach(async ({browser}) => {
    console.log("AfterEach")
})


// npx playwright test day10-hook.spec.js --headed --project=chromium
