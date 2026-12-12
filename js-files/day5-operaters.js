// operators



//1 ARITHMETIC

 var a =10
 var b = 20

 var c = a+b
 console.log(c)

 var a =10
 var b = 20
 
 var c = a-b
 console.log(c)

 var a =10
 var b = 20
 
 var c = a/b           //quotient
 console.log(c)

 var a =10
 var b = 20
 
 var c = a*b
 console.log(c)      //Reminder

 var a =10
 var b = 20
 
 var c = a ** b       //power root - 10 * 10* 10 upto 20 times
 console.log(c)

 //2 Assignment

 var a =20
 var b =10

 a = a + b
 console.log(a)   //a=20+10=30
 
a= a-b
 console.log(a)    //a=30-10=20

a= a*b
 console.log(a)   //a=20*10=200

 a /=b
 console.log(a)    //a=200/10=20

a %= b
 console.log(a)   //a=20%10=0

 a **=b
 console.log(a) //a=0 *10 = 10

 //3 comparison

 var a= 100
 var b= "100"
 
 console.log(a==b) // it will check content value

 console.log(a===b) // it will check content value and type


console.log(a < b) 

console.log(a <= b)

console.log(a>b)

console.log(a>=b) 

console.log(a!=b) 

console.log(a!==b) 

//4 Logical

//&& AND, || OR, NOT

var age=24

if(age>=18 && age<+60 && age==='24'){
    console.log("Eligible")
}
else{
     console.log(" NOT Eligible")
}

/** && AND 
 * true & true =true
 * true & false =false
 * false & true = false
 * false & false = false
 * 
 * */
var age=61
if(age >= 18 || age <= 60 || age=== '24'){
    console.log("Eligible")
}
else{
     console.log(" NOT Eligible")

     
}
/** && OR 
 * true | true =true
 * true | false =true
 * false | true = true
 * false | false = false
 * 
 * */

//! Not - Undefined, Null, false, 0

var ac=0
if(!ac){
    console.log(true)
}
else{
    console.log(false)

}

// 5 ternary

var abc=24

var xyz=(abc >=18)? true : false
console.log(xyz)

var xyz=(abc >=18 && age==='24')? "yes": "No"
console.log(xyz)


//6 urary
//post increment/decrement

var abc = 100

console.log( abc++ , abc, abc++,abc)


//pre incement/decrement

var xyz = 200

console.log( --xyz, xyz))
