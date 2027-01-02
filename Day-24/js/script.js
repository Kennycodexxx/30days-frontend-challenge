const heading = document.querySelector("h1");
heading.textContent = "Hello from JavaScript!";

//heading.style.color = "orange";

//heading.style.backgroundColor = "grey";

//heading.style.fontSize = "40px";

//heading.style.padding = "10px";

heading.classList.add("highlight");

// Add the highlight class
heading.classList.add("highlight");

// Remove the highlight class
heading.classList.remove("highlight");

// Toggle the highlight class
heading.classList.toggle("highlight");

const paragraph = document.querySelector("p");

paragraph.textContent = "Now creating texts using JavaScript";

const image = document.querySelector("img");

image.src = "images/fireworks.jpg";
const link = document.querySelector("a");

link.setAttribute("href", "https://www.youtube.com");
const button = document.querySelector("button");
const list = document.querySelector("ul");

const item = document.createElement("li");

item.textContent = "A new list item";

list.append(item);

const secondItem = document.createElement("li");

secondItem.textContent = "Learning JavaScript DOM";

list.append(secondItem);


// Select the page body
const page = document.body;

// Change the heading
heading.textContent = "Feeling Happy Today!";

// Change the page background using a CSS class
page.classList.add("happy-mood");

console.log(heading);
console.log(paragraph);
console.log(button);