console.log("--------------------------------");
console.log("push, pop, slice, shift and unshift methods in JavaScript when accessing array elements.");
const fruits = ["Apple", "Banana", "Cherry", "Date"];
console.log("Original array:", fruits);
console.log("--------------------------------");

console.log("Accessing array elements using index:");
console.log("First element:", fruits[0]);
console.log("Third element:", fruits[2]);
console.log("--------------------------------");

console.log("Using push method to add an element at the end of the array:");
fruits.push("Elderberry");
console.log("Added element:", fruits[fruits.length - 1]);
console.log("Array after push:", fruits);

console.log("--------------------------------");
console.log("Using pop method to remove the last element of the array:");
const lastFruit = fruits.pop();
console.log("Removed element:", lastFruit);
console.log("Array after pop:", fruits);

console.log("--------------------------------");
console.log("Using unshift method to add an element at the beginning of the array:");
fruits.unshift("Fig");
console.log("Added element:", fruits[0]);
console.log("Array after unshift:", fruits);

console.log("--------------------------------");
console.log("Using shift method to remove the first element of the array:");
const firstFruit = fruits.shift();
console.log("Removed element:", firstFruit);
console.log("Array after shift:", fruits);

console.log("--------------------------------");
console.log("Using indexOf method to find the index of an element in the array:");
const index = fruits.indexOf("Cherry");
console.log("Index of 'Cherry':", index);

console.log("--------------------------------");
console.log("Using splice method to remove elements from the array:");
const removedFruits = fruits.splice(1, 1);
console.log("Removed elements:", removedFruits);
console.log("Array after splice:", fruits);

console.log("--------------------------------");
console.log("Iterating over the array using forEach method:");
fruits.forEach((fruit, index) => {
    console.log(`Element at index ${index}: ${fruit}`);
});
//output:
// Element at index 0: Fig
// Element at index 1: Cherry

console.log("--------------------------------");
