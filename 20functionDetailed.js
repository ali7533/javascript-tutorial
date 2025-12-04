// JavaScript Functions - In-Depth Tutorial

console.log("=== JavaScript Function Details Demo ===\n");

// 1. Function Declaration
function add(a, b) {
    return a + b;
}
console.log("Function Declaration add(2,3):", add(2, 3));

// 2. Function Expression
const multiply = function(x, y) {
    return x * y;
};
console.log("Function Expression multiply(4,5):", multiply(4, 5));

// 3. Arrow Functions
const square = (n) => n * n;
console.log("Arrow Function square(6):", square(6));

// 4. Functions Are First-Class Objects
function greet(name) {
    return "Hello, " + name + "!";
}
function processGreeting(fn, value) {
    return fn(value);
}
console.log("Passing function as argument:", processGreeting(greet, "World"));

// 5. Functions Can Return Other Functions (Closure)
function makePower(exponent) {
    return function(base) {
        return Math.pow(base, exponent);
    };
}
let cube = makePower(3);
console.log("Closure: cube(2):", cube(2));

// 6. The 'arguments' Object
function sumAll() {
    let total = 0;
    for (let i = 0; i < arguments.length; i++) {
        total += arguments[i];
    }
    return total;
}
console.log("Sum all arguments: sumAll(1,2,3,4):", sumAll(1, 2, 3, 4));

// 7. Default Parameters
function sayHello(name = "Guest") {
    return "Hi, " + name + "!";
}
console.log("Default parameter:", sayHello());

// 8. Function as Object Properties (Methods)
const person = {
    firstName: "Alice",
    lastName: "Wonders",
    getFullName: function() {
        return this.firstName + " " + this.lastName;
    }
};
console.log("Method as function property:", person.getFullName());

// 9. The 'this' Keyword
function showThis() {
    return this;
}
console.log("Global 'this' in function:", showThis() === (typeof window !== "undefined" ? window : global));

// In object context
const car = {
    brand: "Toyota",
    showBrand: function() {
        return this.brand;
    }
};
console.log("Method 'this':", car.showBrand());

// 10. Using bind, call, and apply
function showInfo(city, age) {
    return this.name + ", " + city + ", " + age;
}

const user = {name: "John"};

// call: calls the function with a given this and arguments
console.log("Using call:", showInfo.call(user, "Paris", 30));

// apply: same as call, but arguments are given as array
console.log("Using apply:", showInfo.apply(user, ["Berlin", 28]));

// bind: returns a new function with bound this and optionally preset arguments
const boundInfo = showInfo.bind(user, "London");
console.log("Using bind:", boundInfo(22));

// Practical bind example for event-like handler
const counter = {
    count: 0,
    inc: function() {
        this.count++;
        return this.count;
    }
};
const incDetached = counter.inc;
console.log("Detached inc returns:", incDetached()); // NaN or error due to wrong 'this'
const incBound = counter.inc.bind(counter);
console.log("Bound inc returns:", incBound()); // 1

// 11. Rest Parameters for Variable Arguments
function joinStrings(separator, ...strings) {
    return strings.join(separator);
}
console.log("Rest parameters join:", joinStrings(" - ", "one", "two", "three"));

// 12. Immediately Invoked Function Expression (IIFE)
(function(message) {
    console.log("IIFE runs:", message);
})("JS function detailed!");

// 13. Recursive Functions
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
console.log("Recursive factorial(5):", factorial(5));

// 14. Arrow Functions vs Regular Functions and 'this'
const obj = {
    value: 100,
    regular: function() {
        return this.value;
    },
    arrow: () => {
        // In arrow functions, 'this' is from enclosing scope (not obj).
        return typeof this !== 'undefined' ? this.value : undefined;
    }
};
console.log("Regular function this:", obj.regular());
console.log("Arrow function this:", obj.arrow());

// === End of JavaScript Function Details Demo ===

