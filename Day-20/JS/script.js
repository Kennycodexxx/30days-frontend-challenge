// Test that the script is connected
console.log("Hello, JavaScript!");

// Details about me
const myname = "Morakinyo Kehinde Solomon";   //string
let age = 24;                                 //number
const isStudent = true;                       //boolean


// Check each data type
console.log(typeof myname);
console.log(typeof age);
console.log(typeof isStudent);


// Join text and variables with a template literal
console.log(`I am ${myname} and i am ${age} years old.`);

// Maths of my age
const currentYear = 2026;
console.log(`I was born in ${currentYear - age}.`);
console.log(age + 5);
console.log(age * 12);       //age in months
console.log(age / 2);
console.log(age % 2);         


// let allows the value to change
age = age + 1;
console.log(`Next year I will be ${age}.`);