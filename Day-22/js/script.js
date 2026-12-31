// 1. An array of five hobbies
const hobbies = ["reading", "gaming", "coding", "music", "prompting"];

console.log("First hobby: " + hobbies[0]);
console.log("Number of hobbies: " + hobbies.length);

// 2. Change the array
hobbies.push("reading");   // add to the end
hobbies.push("gaming");   // add to the end
hobbies.pop();             // remove the last one (gaming)
hobbies[1] = "prompting";   // change the second item (coding)

console.log("Updated hobbies: " + hobbies.join(", "));

// 3. Numbers 1 to 10
console.log("--- Numbers 1 to 10 ---");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 4. Times table
const number = 9; // change this to get another table

console.log("--- " + number + " times table ---");
for (let i = 1; i <= 12; i++) {
  console.log(number + " x " + i + " = " + number * i);
}

// 5. Every hobby, using for...of
console.log("--- My hobbies ---");
for (const hobby of hobbies) {
  console.log("I enjoy " + hobby);
}

// 6. Countdown with a while loop
console.log("--- Countdown ---");
let countdown = 5;
while (countdown > 0) {
  console.log(countdown);
  countdown--; // without this, the loop never ends
}
console.log("Go!");

// 7. Add up an array of numbers
const numbers = [10, 20, 30, 40, 50];
let total = 0;

for (const n of numbers) {
  total += n;
}

console.log("--- Total ---");
console.log("Total: " + total);
