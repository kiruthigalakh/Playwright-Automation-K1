// FOR METHOD


var arr = [100, "mobile", 200, "laptops", 300, "Home appliances"]

for(let i =0 ; i<=arr.length-1; i++){ //i(7) <= 7-1 (6)
    console.log( arr[i])
}

console.log('---===---')
 
for(let i =0 ; i<=arr.length-1; i++){
    if(arr[i]=='laptops')
console.log(arr[i])
    }
    
 console.log('----FOR OF----')
 for(const element of arr){
    console.log(element)
 }

 console.log('---- FOR EACH----')
 arr.forEach( function(v){
    console.log(v)
 })

 arr.forEach( function(v){
if( v == 'mobile'){
    console.log(v)
}


 })

 // string = " My name is Raviteja"

 var  str = "My name is Raviteja"

 for(let i=0; i<=str.length-1;i++){

console.log(str[i])
 }

let result = '';
for(let i=0;i<=str.lenth-1;i++){
    if( str[i] !==''){
        result= result + str[i]
    }
    }


console.log(result)

let v =''
for(const element of str){
   v += element
}
console.log(v)
 
//object

var obj = {name : 'kiru', age : 24, course : true}
for (const key in obj){

     console.log(key, "=", obj[key])
}