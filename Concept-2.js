console.log("--------------------------------");
console.log("Difference between var, const and let.");

console.log("");
console.log("var: Variables declared with var are function-scoped or globally-scoped. They can be re-declared and updated.");
function varExample() {
    var x = 10;
    if(true){
        var x = 20; // This will update the value of x in the function scope
        console.log(x);
    }
    console.log(x);
}
varExample();
console.log("--------------------------------");

console.log("let: Variables declared with let are block-scoped. They can be updated but not re-declared within the same scope.");
function letExample() {
    let y = 1;
    if(true){
        let y = 2; // This will create a new variable y in the block scope
        z = 3; // This will create a new variable z in the block scope
        //let z = 3; // error - ReferenceError: z is not defined
        console.log(y); //2
    }
    console.log(y); //1
    console.log(z); //3
}
letExample();
console.log("--------------------------------");

console.log("const: Variables declared with const are block-scoped. They cannot be re-declared or updated. They must be initialized at the time of declaration.");
function constExample() {
    const z = 1;

    if(true){
        const z =2;// This will throw an error because const variables cannot be updated
        console.log(z);
    }
    z = 3;
    console.log(z); //error - TypeError: Assignment to constant variable.
}
constExample();
console.log("--------------------------------");
