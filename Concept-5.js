console.log("--------------------------------");
console.log("Promises in JavaScript");

function fetchData(callback){
    //Fetch data from server - resolve, pending, rejected    
    return new Promise((resolve) => {
    setTimeout( ()=> {
         console.log("Data fetched from server");
         const data = "Sample data";
         resolve(data);
    }, 2000);
});

function processData(data){
    //Process the data
    console.log("Processing: ", data);
}

//OR

const data = await fetchData();
console.log("Processing: ", data);

console.log("--------------------------------");