// JavaScript Data Conversion - In-depth Tutorial

console.log("=== JavaScript Data Conversion Demo ===\n");

// 1. Number to String (and back)
let n = 42;
let str = String(n);
console.log("Number to String:", str, "type:", typeof str);

let backToNum = Number(str);
console.log("String back to Number:", backToNum, "type:", typeof backToNum);

// String concatenation automatically converts to string
console.log("number +" + n + " is a string");

// 2. Booleans to Strings & Numbers
let b = true;
console.log("Boolean true to String:", String(b)); // "true"
console.log("Boolean false to Number:", Number(false)); // 0
console.log("Boolean true to Number:", Number(true)); // 1

// 3. String to Number conversion
let s1 = "123.45";
let s2 = "12 apples";
let s3 = "NaN";
console.log('"123.45" -> Number:', Number(s1));        // 123.45
console.log('"12 apples" -> Number:', Number(s2));    // NaN
console.log('"NaN" -> Number:', Number(s3));          // NaN

// parseInt & parseFloat: tolerate partial numbers
console.log('parseInt("12 apples"):', parseInt(s2));    // 12
console.log('parseFloat("123.45xyz"):', parseFloat("123.45xyz")); // 123.45
console.log('parseInt("0xFF"):', parseInt("0xFF"));     // 255 (hexadecimal)
console.log('parseInt("101", 2):', parseInt("101", 2)); // 5 (binary)

// 4. Number to Boolean conversion (truthy/falsy)
console.log("0 as Boolean:", Boolean(0));         // false
console.log("1 as Boolean:", Boolean(1));         // true
console.log("NaN as Boolean:", Boolean(NaN));     // false
console.log('"" as Boolean:', Boolean(""));       // false
console.log('"hello" as Boolean:', Boolean("hello")); // true

// 5. Array ↔ String
let fruits = ["apple", "banana", "cherry"];
console.log("Array to String (toString):", fruits.toString()); // comma separated
console.log("Array to String (join):", fruits.join(" | "));

let csv = "name,age,city";
console.log('CSV string split to Array:', csv.split(","));

// 6. String <-> JSON
// JSON.stringify: object/array to JSON string
let obj = {x:1, y:"hello", arr:[1,2]};
let jsonStr = JSON.stringify(obj);
console.log("Object to JSON string:", jsonStr, "type:", typeof jsonStr);

// JSON.parse: string to object/array
let backToObj = JSON.parse(jsonStr);
console.log("JSON string to Object:", backToObj, "type:", typeof backToObj);

// 7. Array-like objects to Array
function printArgs() {
    console.log("arguments is Array?", Array.isArray(arguments));
    let arr = Array.from(arguments);
    console.log("Converted arguments to Array:", arr);
}
printArgs(4, 5, 6);

// 8. Object ↔ Map/Set (simple cases)
let entries = Object.entries(obj);
console.log("Object to Array of entries:", entries);

let obj2 = Object.fromEntries(entries);
console.log("Array of entries to Object:", obj2);

// 9. Set ↔ Array
let set = new Set([1,2,3]);
console.log("Set to Array:", Array.from(set));

let arrToSet = new Set(["a", "b", "b"]);
console.log("Array to Set (deduplicates):", arrToSet);

// 10. Map ↔ Array
let map = new Map([["k1", 1], ["k2", 2]]);
console.log("Map to Array:", Array.from(map));

let arrayOfPairs = [["a", 111], ["b", 222]];
let fromArr = new Map(arrayOfPairs);
console.log("Array of pairs to Map:", fromArr);

// 11. Date <-> String/Number
let now = new Date();
console.log("Date to String:", now.toString());
console.log("Date to ISO String:", now.toISOString());
console.log("Date to Number (timestamp):", now.valueOf());

let dateFromStr = new Date("2023-01-02T03:04:05Z");
console.log("String to Date:", dateFromStr);

// 12. Custom conversion: valueOf & toString
let weird = {
    value: 99,
    toString() { return "WeirdObj!"; },
    valueOf() { return this.value; }
};
console.log("Custom object to String:", String(weird)); // "WeirdObj!"
console.log("Custom object to Number:", Number(weird)); // 99

// 13. Forced conversion using unary operators
console.log('+"123" =', +"123");         // 123 (Number)
console.log('!!"text" =', !!"text");     // true (Boolean)
console.log('!!"" =', !!"");             // false

// 14. null and undefined conversions
console.log("String(null):", String(null));         // "null"
console.log("Number(undefined):", Number(undefined)); // NaN
console.log("Boolean(undefined):", Boolean(undefined)); // false

console.log("\n=== End of Data Conversion Demo ===");

