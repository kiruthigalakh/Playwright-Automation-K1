// object oriented Programming


let obj = {
    name : Tej ,
    age : 24 ,
    course : false ,
    
    
    abc : function (){
          console.log('Hello World')
             
    
    } ,

    xyz : { company : 'TechM' , empid : 786, job :true }

}

console.log(obj)

// DOT NOTATION

console.log(obj.name)

//BRACE NOTATION
console.log(obj['Course'])

// CHAINING

console.log(obj.xyz.empid)
obj.abc()

//ADD
obj.arr = [10, "playwright", true]
console.log(obj)

//Update
obj.name="Sivan"
console.log(obj)

//Remove

delete obj.course
console.log(obj)
