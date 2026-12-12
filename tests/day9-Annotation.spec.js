


import {test , expect} from "@playwright/test"

test.only("Test 1" , async()=> {

console.log("Only")

})

test.skip("Test 2" , async() => {

console.log("Skip")

})

test.fail("Test 3" , async() => {
 expect(2).toBe(1)
console.log("Fail")

})

test.fixme("Test 4" , async() => {

console.log("Fix Me")

})
test.slow("Test 5" , async() => {

console.log("Slow")

})

test("Test 6" , async() => {
test.setTimeout(12 * 10000)
console.log("Set Timeout")

})