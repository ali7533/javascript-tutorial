// Program to learn about numbers in JavaScript, in detail

console.log("=== Basic Number Types ===");
let intNum = 42;
let floatNum = 3.14159;
let negNum = -7;
let bigNum = 9e6;
let smallNum = 0.0003;

console.log("Integer:", intNum);
console.log("Float:", floatNum);
console.log("Negative:", negNum);
console.log("Exponential (Big):", bigNum);
console.log("Exponential (Small):", smallNum);

console.log("\n=== Special Numeric Values ===");
console.log("Infinity:", Infinity);
console.log("-Infinity:", -Infinity);
console.log("NaN Example (0/0):", 0/0);

console.log("\nIs NaN(123)?", isNaN(123));
console.log("Is NaN('hello')?", isNaN("hello"));
console.log("Number.isNaN('hello')?", Number.isNaN("hello"));

console.log("\n=== Number Methods ===");
let n = 12345.6789;
console.log("n =", n);
console.log("toFixed(2):", n.toFixed(2));
console.log("toExponential(3):", n.toExponential(3));
console.log("toPrecision(6):", n.toPrecision(6));
console.log("toString():", n.toString());
console.log("toString(2):", n.toString(2), "(binary)");

console.log("\n=== Number Parsing ===");
console.log("parseInt('100px'):", parseInt("100px"));       // 100
console.log("parseFloat('12.34abc'):", parseFloat("12.34abc")); // 12.34
console.log("Number('27'):", Number("27"));

console.log("\n=== Number Constants ===");
console.log("Number.MAX_VALUE:", Number.MAX_VALUE);
console.log("Number.MIN_VALUE:", Number.MIN_VALUE);
console.log("Number.MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);
console.log("Number.MIN_SAFE_INTEGER:", Number.MIN_SAFE_INTEGER);
console.log("Number.EPSILON:", Number.EPSILON);

console.log("\n=== Numeric Checks ===");
console.log("isFinite(10):", isFinite(10));
console.log("isFinite(Infinity):", isFinite(Infinity));
console.log("Number.isFinite('123'):", Number.isFinite("123"));
console.log("Number.isInteger(1.0):", Number.isInteger(1.0));
console.log("Number.isInteger(1.23):", Number.isInteger(1.23));

console.log("\n=== Math Object ===");
console.log("Math.PI:", Math.PI);
console.log("Math.E:", Math.E);
console.log("Math.abs(-8):", Math.abs(-8));
console.log("Math.round(2.6):", Math.round(2.6));
console.log("Math.floor(2.9):", Math.floor(2.9));
console.log("Math.ceil(2.1):", Math.ceil(2.1));
console.log("Math.trunc(2.8):", Math.trunc(2.8));

console.log("Math.pow(2, 4):", Math.pow(2, 4));
console.log("Math.sqrt(25):", Math.sqrt(25));
console.log("Math.max(3, 7, 2):", Math.max(3, 7, 2));
console.log("Math.min(3, 7, 2):", Math.min(3, 7, 2));
console.log("Math.random() (0-1):", Math.random());

console.log("\n=== Dealing with Floating Point Precision ===");
let sum = 0.1 + 0.2;
console.log("0.1 + 0.2 =", sum);
console.log("Is 0.1 + 0.2 === 0.3?", sum === 0.3);

console.log("\n=== BigInt ===");
let bigInt = 1234567890123456789012345678901234567890n; // 'n' denotes BigInt
let bigInt2=BigInt(1234567890123456789012345678901234567890)
console.log("BigInt value:", bigInt);
console.log("BigInt2 value:", bigInt2);

console.log("BigInt addition:", bigInt + 10n);

console.log("\n=== Number Conversion ===");
console.log("Number('42'):", Number('42')); // 42
console.log("parseInt('101', 2):", parseInt('101', 2)); // binary to decimal = 5
console.log("parseInt('FF', 16):", parseInt('FF', 16)); // hex to decimal = 255

