// let names = ['ali','shazaib','shakeel','shayan','moazam','bilal'];

// // it is for of loop practically used in industries to loop through a repeated task
// for(let name of names)
// {
//     console.log(name);
// }

let studentData =[
    {
    name: "Shazaib",
    age: 26,
    height: 5.3
},
{
    name: 'sameer sadar',
    age: 21,
    height: 6.2
},
{
    name: 'Muhammad Hussnain',
    age: 20,
    height: 5.3
}
]

for(let key in studentData)
{
    console.log(key, studentData[key])
}