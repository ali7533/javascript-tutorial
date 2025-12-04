// Program to learn about functions in JavaScript

// 1. Function Declaration
function greet(name) {
    console.log("Hello, " + name + "!");
}

greet("Alice");

// 2. Function Expression
const square = function(num) {
    return num * num;
};
console.log("Square of 5:", square(5));

// 3. Arrow Function
const add = (a, b) => a + b;
console.log("Add 2 + 3:", add(2, 3));

// 4. Default Parameters
function multiply(a, b = 2) {
    return a * b;
}
console.log("Multiply 6 (default b):", multiply(6));
console.log("Multiply 6 and 4:", multiply(6, 4));

// 5. Rest Parameters
function sumAll(...numbers) {
    let total = 0;
    for (let n of numbers) {
        total += n;
    }
    return total;
}
console.log("Sum All 1,2,3,4:", sumAll(1,2,3,4));

// 6. Returning Values
function getGreeting(name) {
    return `Hi, ${name}!`;
}
console.log(getGreeting("Bob"));

// 7. Anonymous function (often with setTimeout/setInterval)
setTimeout(function() {
    console.log("This prints after 1 second (1000ms).");
}, 1000);

// 8. Callback Function Example
function processUserInput(callback) {
    let userName = "Charlie";
    callback(userName);
}
processUserInput(function(name) {
    console.log("Welcome,", name);
});

// 9. Nested Functions & Closures
function makeMultiplier(x) {
    return function(y) {
        return x * y;
    };
}
let double = makeMultiplier(2);
console.log("Double 8:", double(8));

// 10. Function Hoisting (only for function declarations)
hoisted();
function hoisted() {
    console.log("This function is hoisted!");
}

// 11. Arrow function with no parameters
const sayHi = () => console.log("Hi with arrow function!");
sayHi();

// 12. Function as object property (method)
const calculator = {
    add: function(x, y) { return x + y; },
    subtract(x, y) { return x - y; } // method shorthand
};
console.log("Calculator add:", calculator.add(7, 3));
console.log("Calculator subtract:", calculator.subtract(7, 3));

// 13. Immediately Invoked Function Expression (IIFE)
(function(){
    console.log("IIFE ran immediately!");
})();

// 14. Using arguments object (old-school)
function showArguments() {
    console.log("Arguments received:", arguments);
}
showArguments(1, "two", true);

// Example: Using callback functions for different greetings

function greetUser(name, callback) {
    console.log("Preparing to greet user...");
    callback(name);
}

// Define two callback functions
function sayHello(name) {
    console.log("Hello,", name + "!");
}

function sayGoodbye(name) {
    console.log("Goodbye,", name + "!");
}

// Use greetUser with different callbacks
greetUser("Alice", sayHello);      // Outputs: Hello, Alice!
greetUser("Bob", sayGoodbye);      // Outputs: Goodbye, Bob!

// Callback with arrow function:
greetUser("Eve", (name) => {
    console.log("Nice to meet you,", name + ".");
});
