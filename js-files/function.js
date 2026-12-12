// function

const { memo } = require("react")


//without parameter
 function greet(){

    console.log('This is Normal Function')
 }

 greet()

greet()

//with parameter

function isEven(a, b) {
    return a + b
}

console.log(isEven(10, 5))

console.log(isEven(1,50))

//default

function defalt( name = 'Guest' ){

    console.log("Hi" , name)

    }
    defalt()
    defalt("Harish")

    function defalt( name = 'Ai' ){

    console.log("Hi" , name)

    }
    defalt()
    defalt("David")

    // hosting

    isPositive(10, 5)
    
    function isPositive(){

        console.log('Hello World')
    }
 function isPositive(num1, num2){

    console.log(num1 == num2)
 }


 //2 expression function

 //withou param

 let a1 = function(){

    console.log("This is Expression")

     }

     // with param

     let a2= function(a , b, c){

        return a + b - c
     }

     console.log(a2(5,10,2))


     //default param

     let a3 = function(name='User'){

        console.log("Hello", name)
     }
     a3()
     a3('Nandha')

     // 3 Arrow function

     //withot param

     let b1 = () =>{
        console.log("This is Arrow")
     }

     let b2 = () => console.log("This is Arrow")
     b2()

     //with param

     let b3 = (num1, num2, num3) => {

        return num1 + num2 - num3
     }

     let b4 = (num1, num2, num3) => num1 + num2 - num3
     console.log(b4(10,20,15))

     //default

     let b5 = (name = 'Solders') => console.log("Hi" , name)
     b5()
     b5('Warriors')

     //5 Anonymous

     //console.log('Start')
     //setTimeout( () => console.log('Middle'), 5000)
     // console.log('End')

      //6 callback

      function sayGoodbye(){
        console.log("Good Bye!")
      }

      function greetUser(name, a){

        console.log("Hello," + name)
        a()
      }
      greetUser("Jagan" , sayGoodbye)
