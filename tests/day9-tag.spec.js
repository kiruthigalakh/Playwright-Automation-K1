

import {test, expect} from "@playwright/test"

test("Test1" , {tag : "@smoke"} , async() => {

console.log("smoke")

})

test("Test2" , {tag : "@Sanity"} , async() => {
console.log("SANITY")


})

test("Test3 @reg" , async() => {
console.log("REG")


})

test("Test4" , {tag : "@smoke@Sanity"} , async() => {
console.log("SMOKE AND SANITY")


})

test("Test5" , {tag : "@sanity@reg"} , async() => {
console.log("SANITY AND REG")


})

test("Test6" , {tag : "@smoke@Sanity"} , async() => {
console.log("SMOKE AND SANITY")


})

//npx playwright test day9-tag.spec.js --grep "@smoke"

//npx playwright test day9-tag.spec.js --grep "@smoke" --grep-invert "@sanity"

//npx playwright test day9-tag.spec.js --grep "Test 4 | Test 2"