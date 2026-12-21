let user: {name : string, age: number} =
{
    name: "Alice", 
    age: 30
};


console.log(user);


// We can define the datatype like that for the arrays
let num: number[] = [12, 3, 4];
console.log(num);


let num1 : (string | number)[]= ["Ali",1,"Shazaib",30];
console.log(num1);




// We can define interface like that

interface User  {
 name: string,
 age: number
}

const u: User = {name: "Shazaib", age: 24};
console.log(u);