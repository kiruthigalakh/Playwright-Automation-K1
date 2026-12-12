// conditional statements

//IF, ELSE IF, ELSE

let mark = "hid"

if( mark <=100 && mark >=85){

    console.log("GRADE: A")
}
else if( mark <=84 && mark>=65){
    console.log("GRADE: B")
} 

else if( mark <=64 && mark>=35){
    console.log("GRADE: C")
} 

else if( isNAN(mark)){
    console.log("This is not a Number...")
}
else{
    console.log("Sorry your failed")
}


let day = 3
switch(day){

    case 1:
        console.log("Monday")
        break
     case 2:
        console.log("Tuesday")
        break

       case 3:
        console.log("wednesday")
        break
       case 4:
        console.log("Thursday")
        break

        case 5:
            console.log("friday")
            break   
            default:
                console.log("Happy its weekend")
                break


}
