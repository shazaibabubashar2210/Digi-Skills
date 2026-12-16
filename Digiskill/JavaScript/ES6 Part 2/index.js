let names= ["Shazaib","Ali","Hussnain","Sameer"];

// Spread operator are used to cobine two arrays or objects into one. It is also used to copy an array or object into another array or object.


let names2=["Shayan","Moazam"];
console.log(...names,...names2);



// Spread Operators with objects

let user={
    name:"Shazaib",
    age:26,
    city:"Lahore"
}

let updates = {

    country: "Pakistan"
}

let updatedUser = {...user,...updates};
console.log(updatedUser);


// Enchanced Object Literals

let name = "Shazaib";
let age = 26;


let user1= {name: name, age:age};
// we can also write above statement like that 
let user2= {name, age};
console.log(user1);
console.log(user2);


let n = "Shazaib";
let email = "shazaib@example.com";
let user3 = {
    [email]: n
}

console.log(user3);


// nullish coalease when we have a null value or undefined value than we can print the default instead of crashing the application


let userName = null;
let userName2 = userName ?? "Default User";
console.log(userName2);