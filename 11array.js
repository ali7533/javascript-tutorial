// JavaScript Arrays - In-depth Tutorial

console.log("=== JavaScript Arrays Demo ===\n");

// 1. Array Creation
let fruits = ["Apple", "Banana", "Cherry"];
console.log("Array fruits:", fruits);

// You can also use new Array(), but [] is preferred
let numbers = new Array(1, 2, 3, 4, 5);
console.log("Array numbers:", numbers);

// 2. Accessing Elements
console.log("First fruit:", fruits[0]);
console.log("Last fruit:", fruits[fruits.length - 1]);

// 3. Changing Elements
fruits[1] = "Blueberry";
console.log("After changing Banana to Blueberry:", fruits);

// 4. Array Length
console.log("Fruits length:", fruits.length);

// 5. Adding Elements
fruits.push("Date"); // to the end
console.log("After push 'Date':", fruits);

fruits.unshift("Apricot"); // to the start
console.log("After unshift 'Apricot':", fruits);

// 6. Removing Elements
let last = fruits.pop(); // removes last
console.log("Popped element:", last, "Fruits:", fruits);

let first = fruits.shift(); // removes first
console.log("Shifted element:", first, "Fruits:", fruits);

// 7. Splice (add/remove at any position)
fruits.splice(1, 0, "Kiwi"); // insert at index 1, remove 0, insert 'Kiwi'
console.log("After splice (insert Kiwi):", fruits);

let removed = fruits.splice(2, 1); // remove 1 at index 2
console.log("Removed with splice:", removed, "Fruits:", fruits);

// 8. Slicing Arrays (extract elements)
let citrus = fruits.slice(0, 2); // end not included
console.log("Sliced array (0-2):", citrus);
console.log("Original fruits still:", fruits);

// 9. Iterating over an array
console.log("\nIterate with for loop:");
for (let i = 0; i < fruits.length; i++) {
    console.log(`Index ${i}:`, fruits[i]);
}

// for...of loop
console.log("\nIterate with for...of:");
for (let fruit of fruits) {
    console.log(fruit);
}

// forEach method
console.log("\nIterate with forEach:");
fruits.forEach(function(item, idx) {
    console.log(idx, item);
});

// 10. Transforming Arrays

// map() creates a new array by applying a function
let fruitLengths = fruits.map(fruit => fruit.length);
console.log("Length of each fruit:", fruitLengths);

// filter() to select certain elements
let longFruits = fruits.filter(f => f.length > 5);
console.log("Fruits with names > 5 letters:", longFruits);

// reduce() to accumulate a value
let totalChars = fruits.reduce((sum, fruit) => sum + fruit.length, 0);
console.log("Total number of characters in fruits:", totalChars);

// 11. Searching

console.log("Index of 'Apple':", fruits.indexOf("Apple"));
console.log("Includes 'Kiwi'?", fruits.includes("Kiwi"));

// find() and findIndex()
let found = fruits.find(fruit => fruit.startsWith("K"));
console.log("First fruit starting with 'K':", found);

let idx = fruits.findIndex(fruit => fruit === "Kiwi");
console.log("Index of 'Kiwi':", idx);

// 12. Sorting Arrays

let nums = [4, 29, 14, 2, 7];
nums.sort(); // By default sorts as strings!
console.log("\nSorted as string:", nums);

nums.sort((a,b) => a-b); // Numeric sort
console.log("Sorted numerically (ascending):", nums);

nums.reverse();
console.log("Reversed array:", nums);

// 13. Joining and Splitting

let joined = fruits.join(", ");
console.log("\nJoined fruits string:", joined);

let splitArr = joined.split(", ");
console.log("Split string back to array:", splitArr);

// 14. Concatenation
let moreFruits = fruits.concat(['Mango','Grape']);
console.log("Concatenated fruits:", moreFruits);

// 15. Multidimensional Arrays
let matrix = [
    [1, 2],
    [3, 4],
    [5, 6]
];
console.log("\n2D array (matrix):", matrix);
console.log("Element at [2][1]:", matrix[2][1]);

// 16. Spread Operator (ES6)
let fruitsCopy = [...fruits];
console.log("Copied with spread:", fruitsCopy);

// 17. Array Destructuring (ES6)
let [a, b, c] = fruits;
console.log("Destructured fruits:", a, b, c);

// 18. Filling & Emptying Arrays

let arr = new Array(5).fill(0);
console.log("Filled array of zeros:", arr);

arr.length = 0; // empties array
console.log("After arr.length = 0:", arr);

// 19. Flat & FlatMap (ES2019+)
let nested = [1, 2, [3, 4, [5, 6]]];
console.log("Flattened one level:", nested.flat());
console.log("Fully flattened:", nested.flat(2));

// 20. Checking Array Type

console.log("Is fruits an array?", Array.isArray(fruits));

// 21. Some & Every

console.log("Does any fruit start with 'A'? ", fruits.some(fruit => fruit.startsWith('A')));
console.log("Do all fruits include 'i'?", fruits.every(fruit => fruit.includes('i')));

// 22. from & of (Array static methods)
let arrFromStr = Array.from("hello");
console.log("Array from string:", arrFromStr);

let arrOf = Array.of(9, 8, 7);
console.log("Array.of(9,8,7):", arrOf);

// 23. Finding the maximum in an array

let someNums = [10, 21, 5, 64, 3];
let max = Math.max(...someNums);
console.log("Maximum number using spread:", max);

// 24. Remove duplicates (using Set)
let dupes = [1, 2, 2, 3, 4, 4, 5];
let unique = [...new Set(dupes)];
console.log("Array with duplicates removed:", unique);

// 25. Array at() method (ES2022+)
console.log("First element (at 0):", fruits.at(0));
console.log("Last element (at -1):", fruits.at(-1));

console.log("\n=== End of JavaScript Arrays Demo ===");
