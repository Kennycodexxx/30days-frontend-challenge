function greet(name) {
  console.log("Hello, "+ name + "!");
}
greet("Kehinde");
greet("Angela");


// Step 29: add two numbers. The first version was:
// function add(a, b) {
  // return a + b;
//}

//Arrow function
  const add = (a, b) => a + b;

  console.log(add(20, 30));
let result = add(20, 30);

console.log(result);

//step 30: Discount calculator

function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
  }
  let finalPrice = calculateDiscount(5000, 10);

  console.log(finalPrice);

  function isAdult(age) {
    return age >= 18;
  }
  let age = 17;

  if(isAdult(age)) {
    console.log("You are an adult.");
  } else {
    console.log("You are not an adult.");
  }

  function greet(name = "friend") {
    return `Hello, ${name}!`;
  }
  
  console.log(greet());
  console.log(greet("Kehinde"));

 function myFunction() {
  let message = "Hello World!";
  console.log(message);
 }

 myFunction();

//console,log(message);