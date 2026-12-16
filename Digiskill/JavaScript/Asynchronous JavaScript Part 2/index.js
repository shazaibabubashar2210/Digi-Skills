
// The async await keywords are used to make a code readable and maintainable 
function FectchData()
{
    return new Promise((resolve, reject) => {
        let isFetched = true; // Example condition  
        if (isFetched) {
        setTimeout(() => {
            resolve("Data fetched successfully!");
        }, 2000);
    }
    else{
        reject("Failed to fetch data.");
    }
});
}


async function SayHello()
{
    try{
        let response = await FectchData();
        console.log(response);
        console.log("Hello, World!");
    }
    catch (error) {
        console.error("Error:", error);
    }
}


SayHello();