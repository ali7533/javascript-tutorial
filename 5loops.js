// Program to learn about loops in JavaScript

console.log("=== For Loop Example ===");
for (let i = 1; i <= 5; i++) {
    console.log("For Loop Iteration:", i);
}

console.log("\n=== While Loop Example ===");
let count = 1;
while (count <= 5) {
    console.log("While Loop Iteration:", count);
    count++;
}

console.log("\n=== Do...While Loop Example ===");
let num = 1;
do {
    console.log("Do...While Loop Iteration:", num);
    num++;
} while (num <= 5);

console.log("\n=== For...of Loop Example ===");
const fruits = ["Apple", "Banana", "Cherry"];
for (const fruit of fruits) {
    console.log("Fruit:", fruit);
}

console.log("\n=== For...in Loop Example ===");
const person = { name: "Alice", age: 25, city: "Paris" };
for (const key in person) {
    if (person.hasOwnProperty(key)) {
        console.log(key + ":", person[key]);
    }
}




console.log("\n=== Loop with break and continue Example ===");

for (let i = 1; i <= 10; i++) {
    if (i === 4) {
        console.log("Continue at", i);
        continue; // Skip this iteration when i is 4
    }
    if (i === 8) {
        console.log("Break at", i);
        break; // Exit the loop when i is 8
    }
    console.log("Current number:", i);
}
