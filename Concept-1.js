console.log("--------------------------------");
console.log("We can call functions in JavaScript using the function name followed by parentheses.");
const person = {
    name: "John",
    age: 30,
    greet: function() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}
person.greet();
console.log("--------------------------------");

console.log("Regular function.");
function sayHello() {
    return "Hello!";
}

const helloMsg = sayHello();
console.log(helloMsg);
console.log("--------------------------------");

console.log("Anonymous function syntax and implementation.");
const greet = function(name) {
    return "Hello, I am " + name;
};
console.log(greet("John"));
console.log("--------------------------------");
