

//** PROMISE is an OBJECT in Javascript





let prom1= new Promise( (resolve, reject) => {

    let payment = false

    if(payment){
          resolve(12000)
    }else{
        reject(new Error("Due to Insufficient funds..."))

    }


})
 

prom1.then( (res) => console.log("Thank I Received", res))
.catch( (rej) => console.log(rej))
.finally( () => console.log("This is Finally")) 



// Approach 2


let prom2= new Promise( (resolve, reject) => {

    let payment = true

    if(payment){
          resolve()
    }else{
        reject()

    }


})
 

prom1.then( (res) => console.log("Ur Payment is successsfull", res))
.catch( () => console.log(new Error("Due to network Issue/ Server down..")))





//** ASYNC - It will make a function return a Promise. */
//** AWAIT - It will pause the execution until a promise is Resolve or Reject */



async function fetchData(){


    return new Promise( (resolve, reject) => {
    setTimeout (() => {
    resolve("This is Async!"),
    reject(new Error("This async is failed"))
    }, 3000)


    })
}

async function display() {
 
    console.log("Hi")


    try{
        let dt  = await fetchData()
        console.log(dt)
    } catch(er){
        console.log(er)
    }
    console.log("Bye!!")
}
 
display()



// PROMISE ALL

Promise.all( [

  Promise.resolve("Start") ,
  Promise.resolve("Middle") ,
Promise.resolve("End") ,


]).then( (res) => console.log(res)).catch((rej) => console.log(rej))

// Promise All settled
Promise.allSettled( [

  Promise.resolve("Morning") ,
  Promise.resolve("Afternoon") ,
Promise.resolve("Evening") ,


]).then( (res) => console.log(res)).catch((rej) => console.log(rej))

//PROMISE Race

Promise.race([


    new Promise( (resolve) => setTimeout( () => resolve("This is One"), 2000)) ,
    new Promise( (resolve) => setTimeout( () => resolve("This is Two"), 1000)) ,
    new Promise( (resolve) => setTimeout( () => resolve("This is Three"), 500)) ,


]).then( (res) => console.log(res)).catch((rej) => console.log(rej))