let name = ["Shayan", "Shazaib", "Ali"];
// Add element in the end
name.push("Ahmed");
// Add element in the start
name.unshift("Zain");
console.log(name);

// Removes the element from the end
name.pop();
console.log(name);

// Loop through the array
name.forEach(function(element){
    console.log(element);
})


// map method is used to process to the array and for manipulation of the array

let prices = [100, 200, 300, 400];
let updatedArray = prices.map((value)=>{
    value = value * 2;
    return value;
})

console.log("Processed array :",updatedArray);



let ages = [10, 20, 30, 40, 50];

let updatedAges = ages.filter((value)=>{
    return value > 18;
});

console.log("Filtered ages :", updatedAges);



// Reduce is used to return a final calculated value
let numbers = [1, 2, 3, 4, 5];
let total = numbers.reduce((sum,value)=>{
    return sum + value;
},0);
console.log("Total :", total);