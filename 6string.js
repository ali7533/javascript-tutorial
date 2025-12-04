// Program to learn about strings in detail

console.log("=== String Declaration ===");
let str1 = "Hello, World!";
let str2 = 'Single quotes work too!';
let str3 = `Template literals are handy for:
- Multiline strings
- Variable interpolation`;

console.log(str1);
console.log(str2);
console.log(str3);

console.log("\n=== String Length ===");
console.log(`Length of str1: ${str1.length}`);

console.log("\n=== String Indexing & Access ===");
console.log(`First character: ${str1[0]}`);
console.log(`Last character: ${str1[str1.length - 1]}`);

console.log("\n=== Escape Characters ===");
let str4 = "He said, \"JavaScript is awesome!\"\nNew line here.\tAnd a tab.";
console.log(str4);

console.log("\n=== String Concatenation ===");
let greet = "Hello";
let name = "Alice";
let message1 = greet + ", " + name + "!";
let message2 = `${greet}, ${name}! (using template literals)`;
console.log(message1);
console.log(message2);

console.log("\n=== Useful String Methods ===");
let sample = "  JavaScript String Methods  ";
console.log(`Original: "${sample}"`);

// trim()
console.log(`Trimmed: "${sample.trim()}"`);
// toUpperCase() & toLowerCase()
console.log(`Uppercase: "${sample.toUpperCase()}"`);
console.log(`Lowercase: "${sample.toLowerCase()}"`);

// slice()
console.log(`Slice (0, 10): "${sample.slice(0, 10)}"`);
// substring()
console.log(`Substring (2, 13): "${sample.substring(2, 13)}"`);
// substr() (legacy)
console.log(`Substr (2, 6): "${sample.substr(2, 6)}"`);

// replace()
let replaced = sample.replace("String", "Text");
console.log(`After replace: "${replaced}"`);

// replaceAll()
let str5 = "dog, dog, dog!";
console.log(`Replace all 'dog' with 'cat': "${str5.replaceAll("dog", "cat")}"`);

// split()
let csv = "apple,banana,cherry";
let fruits = csv.split(",");
console.log("Split CSV:", fruits);

// includes(), startsWith(), endsWith()
console.log(`Includes "Script"? ${sample.includes("Script")}`);
console.log(`Starts with "  Java"? ${sample.startsWith("  Java")}`);
console.log(`Ends with "Methods  "? ${sample.endsWith("Methods  ")}`);

// repeat()
let laugh = "ha";
console.log(`Repeat("ha", 3): ${laugh.repeat(3)}`);

// padStart() and padEnd()
let numStr = "5";
console.log(`padStart(3, "0"): "${numStr.padStart(3, "0")}"`);
console.log(`padEnd(3, "*"): "${numStr.padEnd(3, "*")}"`);

console.log("\n=== String Search Methods ===");
let searchStr = "Find where 'is' occurs in this string.";
console.log(`indexOf("is"): ${searchStr.indexOf("is")}`);
console.log(`lastIndexOf("is"): ${searchStr.lastIndexOf("is")}`);
console.log(`search(/is/): ${searchStr.search(/is/)}`);

// match(), matchAll()
let matchSample = "air, fair, hair";
let regex = /air/g;
console.log("match(/air/g):", matchSample.match(regex));
console.log("matchAll(/air/g):", [...matchSample.matchAll(regex)]);

console.log("\n=== String to Number Conversion ===");
let strNum = "42";
console.log(`parseInt("42"): ${parseInt(strNum)}`);
console.log(`parseFloat("3.14"): ${parseFloat("3.14")}`);
console.log(`Number("123"): ${Number("123")}`);

console.log("\n=== Unicode & Character Codes ===");
let heart = "❤";
console.log(`Heart: ${heart} char code: ${heart.charCodeAt(0)}`); // code unit
console.log(`charAt(1) of "Hello": ${"Hello".charAt(1)}`);
console.log(`fromCharCode(9731): ${String.fromCharCode(9731)}`); // ☃

