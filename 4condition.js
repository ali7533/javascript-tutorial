// Program to learn about conditions in JavaScript

let number = 15;

console.log("Checking number:", number);

// if statement
if (number > 10) {
    console.log("The number is greater than 10.");
}

// if...else statement
if (number % 2 === 0) {
    console.log("The number is even.");
} else {
    console.log("The number is odd.");
}

// if...else if...else statement
if (number < 0) {
    console.log("The number is negative.");
} else if (number === 0) {
    console.log("The number is zero.");
} else {
    console.log("The number is positive.");
}

// Nested if statement
if (number > 0) {
    if (number < 100) {
        console.log("The number is positive and less than 100.");
    }
}

// Using ternary operator
let message = (number > 50) ? "Greater than 50" : "50 or less";
console.log("Ternary check:", message);

// Switch statement example
let color = "red";

switch (color) {
    case 'red':
        console.log("Color is Red.");
        break;
    case 'blue':
        console.log("Color is Blue.");
        break;
    case 'green':
        console.log("Color is Green.");
        break;
    default:
        console.log("Color is not Red, Blue or Green.");
        break;
}

