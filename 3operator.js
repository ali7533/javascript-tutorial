// JavaScript Operators - Detailed Learning Program

console.log("=== JavaScript Operators - Detailed Tutorial ===\n");

// 1. Arithmetic Operators
console.log("1. Arithmetic Operators:");
let a = 12, b = 5;
console.log(`a = ${a}, b = ${b}`);
console.log("Addition (a + b):", a + b);
console.log("Subtraction (a - b):", a - b);
console.log("Multiplication (a * b):", a * b);
console.log("Division (a / b):", a / b);
console.log("Modulus (a % b):", a % b);
console.log("Exponentiation (a ** b):", a ** b);
console.log("Increment (a++):", a++);
console.log("After increment, a:", a);
console.log("Decrement (b--):", b--);
console.log("After decrement, b:", b);
console.log("\n");

// 2. Assignment Operators
console.log("2. Assignment Operators:");
let c = 10;
console.log("Assignment (=): c =", c);
c += 5;
console.log("Addition Assignment (c += 5):", c);
c -= 2;
console.log("Subtraction Assignment (c -= 2):", c);
c *= 3;
console.log("Multiplication Assignment (c *= 3):", c);
c /= 4;
console.log("Division Assignment (c /= 4):", c);
c %= 3;
console.log("Modulus Assignment (c %= 3):", c);
c **= 2;
console.log("Exponentiation Assignment (c **= 2):", c);
console.log("\n");

// 3. Comparison Operators
console.log("3. Comparison Operators:");
let x = 7, y = '7';
console.log(`x = ${x} (number), y = '${y}' (string)`);
console.log("Equal (x == y):", x == y);
console.log("Not Equal (x != y):", x != y);
console.log("Strict Equal (x === y):", x === y);
console.log("Strict Not Equal (x !== y):", x !== y);
console.log("Greater than (x > y):", x > y);
console.log("Less than (x < y):", x < y);
console.log("Greater or equal (x >= y):", x >= y);
console.log("Less or equal (x <= y):", x <= y);
console.log("\n");

// 4. Logical Operators
console.log("4. Logical Operators:");
let p = true, q = false;
console.log(`p = ${p}, q = ${q}`);
console.log("Logical AND (p && q):", p && q);
console.log("Logical OR (p || q):", p || q);
console.log("Logical NOT (!p):", !p);

// Short-circuiting demonstration
console.log("Short-circuited AND (false && func()):");
console.log(false && (() => { console.log("Should not print"); return true; })());
console.log("Short-circuited OR (true || func()):");
console.log(true || (() => { console.log("Should not print"); return true; })());
console.log("\n");

// 5. Type Operators
console.log("5. Type Operators:");
let arr = [1,2,3];
console.log("typeof 42:", typeof 42);
console.log("typeof 'abc':", typeof 'abc');
console.log("typeof arr:", typeof arr);
console.log("Array.isArray(arr):", Array.isArray(arr));
let obj = {x:1};
console.log("typeof obj:", typeof obj);
console.log("obj instanceof Object:", obj instanceof Object);
console.log("\n");

// 6. Bitwise Operators
console.log("6. Bitwise Operators:");
let bitA = 5, bitB = 3; // 5: 101, 3: 011
console.log(`bitA = ${bitA} (${bitA.toString(2).padStart(4,'0')}), bitB = ${bitB} (${bitB.toString(2).padStart(4,'0')})`);
console.log("AND (bitA & bitB):", bitA & bitB);   // 101 & 011 = 001 = 1
console.log("OR (bitA | bitB):", bitA | bitB);    // 101 | 011 = 111 = 7
console.log("XOR (bitA ^ bitB):", bitA ^ bitB);   // 101 ^ 011 = 110 = 6
console.log("NOT (~bitA):", ~bitA);               // ~101 = -(101 + 1) = -6
console.log("Left Shift (bitA << 1):", bitA << 1); // 101 << 1 = 1010 = 10
console.log("Right Shift (bitA >> 1):", bitA >> 1); // 101 >> 1 = 10 = 2
console.log("Zero-fill Right Shift (bitA >>> 1):", bitA >>> 1); // 2
console.log("\n");

// 7. String Operators
console.log("7. String Operators:");
let s1 = "Hello", s2 = "world";
let concat = s1 + ", " + s2 + "!";
console.log("Concatenation (s1 + ', ' + s2 + '!'):", concat);

// Template literals
let name = "Jesse";
let greet = `Hello, ${name}!`;
console.log("Template literal greeting:", greet);
console.log("\n");

// 8. Conditional (Ternary) Operator
console.log("8. Conditional (Ternary) Operator:");
let age = 19;
let access = (age >= 18) ? "Allowed" : "Denied";
console.log(`Age = ${age}, Access is:`, access);

age = 14;
access = (age >= 18) ? "Allowed" : "Denied";
console.log(`Age = ${age}, Access is:`, access);
console.log("\n");

// 9. Nullish Coalescing Operator (??)
console.log("9. Nullish Coalescing Operator (??):");
let foo;
console.log("foo ?? 'default':", foo ?? 'default');
foo = 0;
console.log("If foo=0, foo ?? 'default':", foo ?? 'default');
foo = null;
console.log("If foo=null, foo ?? 'default':", foo ?? 'default');
console.log("\n");

// 10. Optional Chaining Operator (?.)
console.log("10. Optional Chaining Operator (?.):");
let person = { name: "Alice", address: { city: "Paris" } };
console.log("person.address.city:", person.address.city);
console.log("person.phone?.mobile:", person.phone?.mobile); // undefined, does not throw
console.log("\n");

// 11. Comma Operator
console.log("11. Comma Operator:");
let z = (2+3, 4+5); // evaluates both, z assigned second value
console.log("let z = (2+3, 4+5):", z);
console.log("\n");

// 12. Destructuring Assignment (Operator)
console.log("12. Destructuring Assignment:");
let coords = [10, 25];
let [lat, lng] = coords;
console.log("Destructured lat, lng from [10,25]:", lat, lng);
let { name: personName, address: { city } } = person;
console.log("Destructured name and city from person:", personName, city);
console.log("\n");

// 13. Spread and Rest Operators (...)
// Spread in array
console.log("13. Spread and Rest Operators:");
let nums1 = [1, 2], nums2 = [3, 4];
let merged = [...nums1, ...nums2];
console.log("Spread: merged array [...nums1, ...nums2]:", merged);

// Rest in function
function sumAll(...args) {
    return args.reduce((acc, cur) => acc + cur, 0);
}
console.log("Rest: sumAll(1,2,3,4):", sumAll(1,2,3,4));
console.log("\n");

// 14. Delete Operator
console.log("14. Delete Operator:");
let sampleObj = { a: 1, b: 2 };
console.log("Before delete sampleObj:", sampleObj);
delete sampleObj.a;
console.log("After delete sampleObj.a:", sampleObj);
console.log("\n");

// 15. typeof and instanceof Operators
console.log("15. typeof and instanceof:");
console.log("typeof 123:", typeof 123);
console.log("typeof 'abc':", typeof "abc");
console.log("typeof null:", typeof null); // "object"
console.log("typeof undefined:", typeof undefined);
console.log("typeof []:", typeof []);
console.log("[].constructor === Array:", [].constructor === Array);
console.log("[1,2,3] instanceof Array:", [1,2,3] instanceof Array);
console.log("{} instanceof Object:", {} instanceof Object);
console.log("null instanceof Object:", null instanceof Object); // false

console.log("\n=== End of JS Operators Tutorial ===");
