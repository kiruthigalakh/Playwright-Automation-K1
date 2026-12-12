var arr=[10, 20, "play", false]



console.log(arr[0])
console.log(arr[1])
console.log(arr[2])
console.log(arr[3])
console.log(arr[7])

console.log(arr.length)
var arr=[10,20,39,40]
arr.push(1, "javascript",true)
console.log(arr)
arr.pop()
console.log(arr)

var arr=[100,200,300,400]
arr.shift()
console.log(arr)
arr.unshift("javascript", false,101)
console.log(arr)

var arr1=[1,2,3]
let arr2=[4,5,6]
//const arr2=[7,8,9]




var arr =[10,20,30,40,50,60,70]
var s = arr.slice(2,5)
console.log(s)

//reverese
var arr=[10,"java",true,"playwr",false]
arr.reverse()
console.log(arr)

//join
var arr= [101,202, 303]
var s= arr.join('<-->')
console.log(s)



var arr= [10,"java",true,2026]
arr.forEach( function(v,i,a){
    console.log(v,i)

    
})

var arr=[2027,"paly", true,20]
var s= arr.values()
for(const element of s){
    console.log(element)

}

//sort

var arr=[11, 2, 9, 81, 16, 37, 52, 46, 11]
var asc=arr.sort(function(a,b){
    return a - b
})
console.log(asc)


var arr=[11, 2, 9, 81, 16, 37, 52, 46, 11]
var desc=arr.sort(function(a,b){
    return b - a
})
console.log(desc)

//12 map

var arr = [4,9,16,25,36.786, 'java', true]

var s=arr.map(function(v){

    return v + 2
})

console.log(s)

//13 filter

var arr= [1,2,3,4,5,6,7,8,9]
var s=arr.filter(function(v){
    return v % 2 == 0
})
console.log(s)


var arr= [1,2,3,4,5,6,7,8,9]
var s=arr.filter(function(v){
    return v % 2 != 0
})
console.log(s)

var s=arr.filter(function(v){
    return v > 3
})

//reduce

var arr = [100, 200, 30, 40]
var s = arr.reduce(function (num1, num2) {

return num1 + num2
}, 100)
console.log(s)

//15 splice  -> starting index, delete count,....values
var arr = [100,200, 300, 400, 500, 600, 700]

//remove
arr.splice(1, 3)
console.log(arr)

//replace

arr.splice(2, 1, 10, 22, "js", 90)
console.log(arr)

//add
arr.splice(2, 0,1,9,27)
console.log(arr)
// 16 to string
var arr= [10, "jayascript", true]
console.log(arr.toString())

//ex sort
//ASC

let arr=['Arun','Bala',]

