// JavaScript Math - In-depth Tutorial

console.log("=== JavaScript Math Demo ===\n");

/*
1. Math Object Overview
- Math is a built-in object with properties & methods for mathematical constants and functions.
- Not a constructor, can't use 'new Math()'.
*/

// 2. Common Math Constants
console.log("Math.PI:", Math.PI);           // π = 3.14159...
console.log("Math.E:", Math.E);             // Euler's number = 2.71828...
console.log("Math.LN2:", Math.LN2);         // Natural log of 2
console.log("Math.SQRT2:", Math.SQRT2);     // Square root of 2

// 3. Basic Arithmetic Functions
console.log("\nMath.abs(-7):", Math.abs(-7));         // Absolute value
console.log("Math.pow(2, 8):", Math.pow(2, 8));       // 2^8 = 256
console.log("2 ** 8:", 2 ** 8);                       // ES2016 exponentiation operator
console.log("Math.sqrt(49):", Math.sqrt(49));         // Square root
console.log("Math.cbrt(27):", Math.cbrt(27));         // Cube root

// 4. Rounding Functions
console.log("\nMath.round(3.49):", Math.round(3.49)); // 3 (nearest integer)
console.log("Math.round(3.5):", Math.round(3.5));     // 4
console.log("Math.floor(3.99):", Math.floor(3.99));   // 3 (down)
console.log("Math.ceil(3.01):", Math.ceil(3.01));     // 4 (up)
console.log("Math.trunc(5.7):", Math.trunc(5.7));     // 5 (remove decimals)

// 5. Min and Max
console.log("\nMath.min(4, -1, 10, 3):", Math.min(4, -1, 10, 3));
console.log("Math.max(4, -1, 10, 3):", Math.max(4, -1, 10, 3));
let nums = [3, 7, 2, 99, 18];
console.log("Max in array:", Math.max(...nums)); // Spread for array arguments

// 6. Random Numbers
console.log("\nMath.random() [0,1):", Math.random());
// Custom function to get random integer in [min, max)
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}
console.log("Random int between 5 and 15:", randomInt(5, 15));
// Random integer in inclusive range:
function randomIntInclusive(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("Random int [10, 20]:", randomIntInclusive(10, 20));

// 7. Trigonometry
console.log("\nMath.sin(Math.PI/2):", Math.sin(Math.PI/2));      // 1
console.log("Math.cos(0):", Math.cos(0));                        // 1
console.log("Math.tan(Math.PI/4):", Math.tan(Math.PI/4));        // ~1
// Inverse functions
console.log("Math.asin(1):", Math.asin(1));                      // π/2
console.log("Math.acos(0):", Math.acos(0));                      // π/2
console.log("Math.atan(1):", Math.atan(1));                      // π/4
// Converting degrees↔radians
function degToRad(deg) {
    return deg * Math.PI / 180;
}
function radToDeg(rad) {
    return rad * 180 / Math.PI;
}
console.log("30° in radians:", degToRad(30));
console.log("π/3 radians in degrees:", radToDeg(Math.PI/3));

// 8. Logarithms & Exponents
console.log("\nMath.log(10):", Math.log(10));                    // Natural log
console.log("Math.log10(100):", Math.log10(100));                // Log base 10
console.log("Math.log2(16):", Math.log2(16));                    // Log base 2
console.log("Math.exp(1):", Math.exp(1));                        // e^1 = Math.E

// 9. Sign and Miscellaneous
console.log("\nMath.sign(-42):", Math.sign(-42));                // -1
console.log("Math.sign(0):", Math.sign(0));                      // 0
console.log("Math.sign(42):", Math.sign(42));                    // 1
console.log("Math.hypot(3,4):", Math.hypot(3,4));                // 5 (Pythagorean theorem)
console.log("Math.clz32(1):", Math.clz32(1));                    // Count leading zeroes in 32-bit binary (31)

// 10. Fused multiply and add
console.log("\nMath.fma(2, 3, 4):", typeof Math.fma === "function" ? Math.fma(2, 3, 4) : "Not supported in this JS engine");

// 11. Working with floating point precision
let sum = 0.1 + 0.2;
console.log("\n0.1 + 0.2 =", sum, "(not exactly 0.3 due to floating-point!)");
console.log("Rounded to 1 decimal:", Math.round(sum * 10) / 10);

// 12. Generating random numbers in a range and rounding
function randomFloat(min, max, decimals = 2) {
    let val = Math.random() * (max - min) + min;
    return Number(val.toFixed(decimals));
}
console.log("\nRandom float between 1.5 and 6.5, 2 decimals:", randomFloat(1.5, 6.5));

// 13. Checking for integer, finite, NaN
console.log("\nNumber.isInteger(10):", Number.isInteger(10));
console.log("Number.isInteger(3.5):", Number.isInteger(3.5));
console.log("Number.isFinite(Infinity):", Number.isFinite(Infinity));
console.log("Number.isNaN(NaN):", Number.isNaN(NaN));

// 14. Practical Example: Dice simulation
console.log("\nSimulating 5 six-sided dice:");
let dice = Array.from({length:5}, () => randomIntInclusive(1,6));
console.log("Dice:", dice);

// 15. Math in geometry: Area of a circle
function circleArea(radius) {
    return Math.PI * radius ** 2;
}
console.log("\nArea of circle with radius 3:", circleArea(3));

// 16. Math in statistics: Mean & Standard Deviation
function mean(arr) {
    let sum = arr.reduce((a,b) => a+b, 0);
    return sum/arr.length;
}
function stddev(arr) {
    let avg = mean(arr);
    let variance = arr.reduce((sum, x) => sum + (x-avg)**2, 0) / arr.length;
    return Math.sqrt(variance);
}
let data = [1, 2, 3, 4, 5];
console.log("\nMean of", data, ":", mean(data));
console.log("Standard deviation:", stddev(data));

// 17. Math.imul for 32-bit integer multiplication
console.log("\nMath.imul(0xffffffff, 7):", Math.imul(0xffffffff, 7));

// 18. Math.expm1 and Math.log1p (accurate for small x)
console.log("Math.expm1(1):", Math.expm1(1));     // e^1 - 1
console.log("Math.log1p(1):", Math.log1p(1));     // ln(1 + 1)

// 19. Math.tanh, Math.sinh, Math.cosh (hyperbolic functions)
console.log("Math.sinh(1):", Math.sinh(1));
console.log("Math.cosh(1):", Math.cosh(1));
console.log("Math.tanh(1):", Math.tanh(1));

// 20. Edge cases: Infinity, -Infinity, NaN
console.log("\nMath.log(0):", Math.log(0));      // -Infinity
console.log("Math.sqrt(-1):", Math.sqrt(-1));    // NaN

console.log("\n=== End of JavaScript Math Demo ===");
