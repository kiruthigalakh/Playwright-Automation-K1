
// sort element in an array

var arr=[11, 2, 9, 16, 37, 11]
var asc=arr.sort(function(a,b){
    return a - b
})
console.log(asc)


var arr=[11, 2, 9, 16, 37, 11]
var desc=arr.sort(function(a,b){
    return b - a
})
console.log(desc)







var arr=[10,"java",true,"playwright",false]
arr.reverse()
console.log(arr)



//Reverse of number

let num1= 45678
let reverse = 0
while(num1 > 0)
{
    let digit1 = num1 % 10
    reverse = reverse *
 10 + digit1

 num = Math.floor(num1 / 10)
}
console.log(reverse)



//prime numbers between 1 to 100

for  (let num1 = 2; num1 <= 100; num1++)
{
let isPrime = true;

    
for (let i = 2;i < num1; i++){
    if (num1 % i === 0) {
        isPrime = false;
        break;
    }
}

if(isPrime)
{
    console.log(num1);
}
}

// check the given striing is palindrome
let str = "level";
let reverse1 = "";

for (let i = str.length - 1; i >= 0; i--) {
    reverse1 = reverse1 + str[i];
}

if (str === reverse1) {
    console.log("Given string is Palindrome");
} else {
    console.log("Given string is Not Palindrome");
}

//program to reverse a string.
let str = "goodmorning";
let reverse = "";

for (let i = str.length - 1; i >= 0; i--) {
    reverse = reverse + str[i];
}


console.log("Reversed String:", reverse)

// factorial
let num = 5;
let fact = 1;

for (let i = 1; i <= num; i++) {
    fact = fact * i;
}

console.log("Factorial:", fact);


//Fibonacci sequence.

let n = 8;
let a = 0;
let b = 1;

for (let i = 1; i <= n; i++) {
    console.log(a);

    let c = a + b;
    a = b;
    b = c;
}
 //largest number in an array
let arr = [40, 45, 5, 60, 85];

let largest = arr[0];

for (let i = 1; i < arr.length; i++) {

    if (arr[i] > largest) {
        largest = arr[i];
    }
}

console.log("Largest Number:", largest);