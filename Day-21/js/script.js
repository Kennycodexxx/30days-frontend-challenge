// Step 11: arithmetic operators, += and ++
console.log(10 + 3);
console.log(10 - 3);
console.log(10 * 3);
console.log(10 / 2);
console.log(10 % 3);

let points = 5;
points += 2;
console.log(points); // 7
points++;
console.log(points); // 8

// Step 12: comparison operators
console.log(5 > 3);    // true
console.log(5 < 3);    // false
console.log(5 >= 5);   // true
console.log(5 <= 4);   // false
console.log(5 === 5);  // true
console.log(5 !== 5);  // false

// Step 13: voting checker
const ageAnswer = prompt("Enter your age");
const age = Number(ageAnswer);

if (ageAnswer === "") {
  console.log("You did not enter an age.");
} else if (age >= 18) {
  console.log("You can vote.");
} else {
  console.log("You are too young to vote.");
}

// Step 14: grade program
const scoreAnswer = prompt("Enter your score");
const score = Number(scoreAnswer);

if (scoreAnswer === "") {
  console.log("You did not enter a score.");
} else if (score >= 70) {
  console.log("Grade A");
} else if (score >= 60) {
  console.log("Grade B");
} else if (score >= 50) {
  console.log("Grade C");
} else if (score >= 45) {
  console.log("Grade D");
} else {
  console.log("Grade F");
}

// Step 15: && (and) for a login check
const username = prompt("Enter your username");
const password = prompt("Enter your password");

if (username === "admin" && password === "1234") {
  console.log("Login successful.");
} else {
  console.log("Wrong username or password.");
}

// Step 15: || (or) to check for the weekend
const day = prompt("Enter a day of the week");

if (day === "Saturday" || day === "Sunday") {
  console.log("It is the weekend.");
} else {
  console.log("It is a weekday.");
}

// Step 15: ! (not) to flip true or false
const isLoggedIn = false;
console.log(!isLoggedIn); // true