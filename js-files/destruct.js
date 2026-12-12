//destructing

//Basic Destructure

var arr = [10, 20, 30]

var[a,b,c] = arr

console.log(a)
console.log(b)
console.log(c)

//skip

var arr = [100, 200, 300, 400, 500]

var [a, , c, , e] = arr

console.log(a)
console.log(c)
console.log([a, , c, , e])

//spread

console.log(...e)