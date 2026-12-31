
// DAY 23: JAVASCRIPT FUNCTIONS

// 1. Greeting function
function greet(name = "friend") {
    return `Hello, ${name}!`;
}

console.log(greet("Kehinde"));
console.log(greet("Angela"));
console.log(greet());

// 2. Addition function (Arrow Function)
const add = (a, b) => a + b;

let result = add(20, 30);

console.log(result);

// 3. Discount calculator
function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}

let finalPrice = calculateDiscount(5000, 10);

console.log(finalPrice);

// 4. Adult checker
function isAdult(age) {
    return age >= 18;
}

let age = 17;

if (isAdult(age)) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult.");
}

// 5. Function scope demonstration
function myFunction() {
    let message = "Hello World!";
    console.log(message);
}

myFunction();

// The variable message cannot be accessed outside myFunction().
