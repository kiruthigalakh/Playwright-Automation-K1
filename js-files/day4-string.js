var str="JavaScript Programming";
console.log(str.length)

console.log(str[0])
console.log(str[1])
console.log(str[2])


//1 slice- starting index betwwen (ending index+1)

var str="JavaScript Programming";
var s = str.slice(0,10)
console.log(s)

var s = str.slice(11,22)
console.log(s)

var s = str.slice(15)
console.log(s)


var s = str.slice(-22,-11)
console.log(s)

// 2 Sub String

var s = str.substring(11,22)
console.log(s)

var s = str.substring(-11,-22)
console.log(s)

//3 replace

var str="java Selenium Javascript Playright"
var s = str.replace("java","*")
console.log(s)

var s = str.replace("java","type")
console.log(s)


//5 concat

var str1="JavaScript"
let str2= " Programming"
const str3=" Language"
 

var s=str1.concat(str2, str3)

console.log(s)
var str= "  Javascript   With    Playwright   "
console.log(str.trim())
console.log(str.trimEnd())
console.log(str.trimStart())

//7 index of

var str=" Java Script Programming"

console.log(str.indexOf("a"))

//8 last index of

console.log(str.lastIndexOf('a'))

//9 Char At

console.log(str.charAt(2))

var str="raviteja786@gmail.com"

console.log(str.split('a'))
console.log(str.split('@'))
console.log(str.split(''))

//upper case
var str="JavaScript"
console.log(str.toUpperCase())

//lowercase
var str ="pLAYWRIGHT"
console.log(str.toLowerCase())

//13 search

var str ="I Love Automation"
console.log(str.search("om"))

var str ="Javascript ->"
console.log(str.repeat(3))

// boolean reurn typed methods
var str="JavaScript is Scripting Language"
//15 includes
console.log(str.includes("zeebra"))

//16 starts with

console.log(str.startsWith('J'))

//17 ends with

console.log(str.endsWith('g'))