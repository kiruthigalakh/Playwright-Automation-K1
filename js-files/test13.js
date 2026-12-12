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


