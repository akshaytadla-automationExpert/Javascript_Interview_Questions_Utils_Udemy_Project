console.log("--------------------------------");
console.log("Is javaScript a synchronous or asynchronous language?");
console.log("Hi, I am 1st program");
console.log("Hi, I am 2nd program");
console.log("Hi, I am 3rd program");
console.log("Hi, I am 4th program");

setTimeout(function(){
    console.log("Hi, I am 5th program");
}, 2000);

console.log("Hi, I am 6th program");
console.log("--------------------------------");

console.log("Callback functions in JavaScript");
function fetchData(callback){
    //Fetch data from server
    setTimeout( ()=> {
         console.log("Data fetched from server");
         const data = "Sample data";
         callback(data);
    }, 2000);
}

function processData(data){
    //Process the data
    console.log("Processing: ", data);
}

function modifyData(data){
    //Process the data
    console.log("Modifying: ", data);
}

fetchData(processData);
fetchData(modifyData);
console.log("--------------------------------");
