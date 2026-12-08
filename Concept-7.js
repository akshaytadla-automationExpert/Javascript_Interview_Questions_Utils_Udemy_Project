// Create array of students with names and scores
// Get results as follows -
// Filters students with scores greater than 36
// Update passed student names in Uppercase
// Total score of passed students
// Using Filter, Map and Reduce methods of Arrays in JavaScript

const students = [
    {name: 'Alice', score: 25},
    {name: 'Bob', score: 55},
    {name: 'Charlie', score: 65},
    {name: 'David', score: 35},
    {name: 'Eve', score: 75}
];

const passedStudents = students.filter(student => student.score >= 36);
console.log("Passed Students:", passedStudents);

const upperCaseNames = passedStudents.map(student => student.name.toUpperCase());
console.log("Passed Student Names in Uppercase:", upperCaseNames);

const totalScore = passedStudents.reduce(function(acc, student) {
    acc = acc + student.score;
    return acc;
}, 0);

console.log("Total Score of Passed Students:", totalScore);
