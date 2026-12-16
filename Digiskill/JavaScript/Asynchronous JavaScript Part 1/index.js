// A asynchronous javascript is that when multiple things running simulataneously, it doesn't wait for one task to finish before starting the next one.



console.log("Start");
setTimeout(() => {
    console.log("This is a message from setTimeout");
}, 2000);

console.log("End");


// A function that passes as an argument is called callback function 

let greet = ()=>{
    console.log("Hello");
}


let DataLoaded = function(callback){

    console.log("Data is loading");
    callback();
}

greet(DataLoaded(greet));



// A callback hell is that when function execute another function than another function

// To prevent from callback hell we use a Promise so instead of horizontal scale the function should scale vertically


let wakeUp=()=>{
    return new Promise((resolve,reject)=>{
        let isAwake = true;
        if(isAwake){
            resolve("I am awake");
        }else{
            reject("I am still sleeping");
        }
    })
}


wakeUp().then((message)=>{
    console.log(message);
}).catch((error)=>{
    console.log(error);
})

