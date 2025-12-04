// JavaScript Array Types - Detailed Tutorial

console.log("=== JavaScript Array Types ===\n");

// 1. Regular Arrays
let arr = [10, "hello", true, null, [1,2], {a: 5}];
console.log("Regular Array (mixed types):", arr);

// 2. Array of Objects
let users = [
    { name: "Alice", age: 24 },
    { name: "Bob", age: 31 }
];
console.log("Array of Objects:", users);

// 3. Multidimensional Arrays (Arrays of Arrays)
let grid = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
console.log("2D Array (Grid):", grid);
console.log("Element at [1][2]:", grid[1][2]); // should print 6

// 4. Sparse Arrays (arrays with "holes")
let sparse = [];
sparse[2] = "third";
console.log("Sparse Array:", sparse);
console.log("Sparse Array length:", sparse.length);

// Checking for missing indexes (undefined vs exists)
console.log("Does sparse[0] exist?", 0 in sparse); // false
console.log("sparse[0]:", sparse[0]); // undefined

// 5. Typed Arrays (ES6+)
// These hold only numbers and are used for efficient binary data
let int8 = new Int8Array([10, -3, 127]);
console.log("Typed Int8Array:", int8);

let float32 = new Float32Array([3.14, 2.71, 0]);
console.log("Typed Float32Array:", float32);

let uint16 = new Uint16Array([500, 65535, 42]);
console.log("Typed Uint16Array:", uint16);

// Typed arrays have fixed length
console.log("Int8Array length:", int8.length);

// 6. Array-like Objects (not strictly arrays)
// Example: arguments object inside function
function example() {
    console.log("arguments object (array-like):", arguments);
    // arguments does NOT have array methods like .map
}
example(1, "a", true);

// Convert array-like to real array:
function convertArguments() {
    let realArray = Array.from(arguments);
    console.log("Converted to real Array:", realArray);
}
convertArguments(1, 2, 3);

// 7. Array with Custom Prototypes (rare)
let arrWithProto = [1, 2, 3];
arrWithProto.customHello = function() {
    console.log("Hello from custom prototype!");
};
console.log("arrWithProto has customHello?", typeof arrWithProto.customHello);
arrWithProto.customHello();

// 8. Array Constructor Examples
let arr1 = new Array(5); // Creates array of length 5, empty slots
console.log("Array created with new Array(5):", arr1, "length:", arr1.length);

let arr2 = Array.of(5); // Creates [5], not length-5!
console.log("Array.of(5):", arr2);

// 9. Arrays with only one type (for better performance)
// (Still not as fast as TypedArrays, but sometimes used in serious code)
let numbers = [1, 2, 3, 4, 5];
console.log("Numbers-only Array:", numbers);

// 10. Immutable Arrays (using Object.freeze)
const frozenArr = Object.freeze([1, 2, 3]);
console.log("Frozen Array (immutable):", frozenArr);
// frozenArr[0] = 99; // does NOT change value in strict mode

// 11. ArrayBuffer and DataView (advanced, for low-level binary)
// This is for manipulating raw memory, not usual day-to-day arrays
let buffer = new ArrayBuffer(8); // 8 bytes
let view = new DataView(buffer);
view.setInt8(0, 42); // set first byte to 42
view.setFloat32(4, 3.21); // set a float starting at 4th byte
console.log("DataView from ArrayBuffer: Int8 at 0 =", view.getInt8(0), ", Float32 at 4 =", view.getFloat32(4));

// 12. Special: Arrays with Symbols as properties
let symArr = [1, 2, 3];
let secret = Symbol("secret");
symArr[secret] = "hidden data";
console.log("Array with symbol property, can access via symbol:", symArr[secret]);

console.log("\n=== End of JS Array Types Demo ===");

