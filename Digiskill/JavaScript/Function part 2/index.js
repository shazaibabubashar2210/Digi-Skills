

// Arrow function make the function code more simipler and easy to maintain
let name = (name) => console.log("Your name is",name);

 name("Shazaib AbuBashar");
 name("Ali");
 name("Zamil");


 // Rest parameter if there is a case we don't know how many parameter function can accepts
 let sum = (...marks)=>{
    let total=0;
    for(let mark of marks)
    {
        total+=mark;
    }

    console.log("Total Marks is",total);
 }

 sum(70,80,65,95);