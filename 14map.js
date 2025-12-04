// JavaScript Map - In-depth Tutorial

console.log("=== JavaScript Map Demo ===\n");

// 1. Creating a Map
let map1 = new Map();
console.log("Empty map:", map1);

let initArr = [
    ["name", "Alice"],
    ["age", 30],
    ["city", "New York"]
];
let map2 = new Map(initArr);
console.log("Initialized from array:", map2);

// 2. Setting and Getting Values
map1.set("color", "red");
map1.set("year", 2024);
console.log("After set:", map1);

console.log("Get 'color':", map1.get("color")); // "red"
console.log("Has 'year'?", map1.has("year"));   // true
console.log("Has 'mood'?", map1.has("mood"));   // false

// 3. Keys can be any type, including objects
let objKey = {id: 99};
map1.set(objKey, "Object as key");
console.log("Get by object key:", map1.get(objKey));

let funcKey = function() {};
map1.set(funcKey, "Function as key");
console.log("Get by function key:", map1.get(funcKey));

map1.set(NaN, "NaN value!");
console.log("NaN key value:", map1.get(NaN));

// 4. Size, Delete, and Clear
console.log("map1 size:", map1.size);
map1.delete("year");
console.log("After deleting 'year', map1:", map1);
map1.clear();
console.log("After clear, map1:", map1);

// 5. Iteration
let capitals = new Map([
    ["France", "Paris"],
    ["Spain", "Madrid"],
    ["Italy", "Rome"]
]);

console.log("\nIterate with for...of (entries):");
for (let [country, capital] of capitals) {
    console.log(country, "=>", capital);
}

console.log("\nIterate keys:");
for (let key of capitals.keys()) {
    console.log(key);
}

console.log("\nIterate values:");
for (let value of capitals.values()) {
    console.log(value);
}

console.log("\nIterate with forEach:");
capitals.forEach((val, key) => {
    console.log(`${key}: ${val}`);
});

// 6. Difference vs. plain Object
let m = new Map();
let o = {};
let arrKey = [1,2,3];
m.set(arrKey, "Array as key");
o[arrKey] = "Array as key";
console.log("\nMap with array key:", m.get(arrKey)); // Okay
console.log("Object with array key:", o[arrKey], "(key gets stringified)");

// 7. Convert between Map and Array
let numsMap = new Map([
    [1, "one"], [2, "two"], [3, "three"]
]);
let arrFromMap = Array.from(numsMap); // [[1, "one"], [2, "two"], [3, "three"]]
console.log("\nArray from Map:", arrFromMap);

let mapFromArr = new Map(arrFromMap);
console.log("Map from array:", mapFromArr);

// 8. Chaining .set()
let chainMap = new Map();
chainMap.set("a", 1).set("b", 2).set("c", 3);
console.log("\nChained set:", chainMap);

// 9. WeakMap intro (keys must be objects, no primitive keys)
let weak = new WeakMap();
let obj1 = {a:1};
weak.set(obj1, "Hello");
console.log("\nWeakMap get obj1:", weak.get(obj1));
// weak.set("x", 1); // ERROR! Only objects as keys allowed

// 10. Practical Example: Counting Occurrences
let words = ["apple","banana","apple","cherry","banana","apple"];
let countMap = new Map();
for (let word of words) {
    countMap.set(word, (countMap.get(word) || 0) + 1);
}
console.log("\nWord count Map:", countMap);

// 11. Converting Map to Object and vice versa
function mapToObj(map) {
    let obj = {};
    for (let [k, v] of map) {
        obj[k] = v;
    }
    return obj;
}
function objToMap(obj) {
    let map = new Map();
    for (let k of Object.keys(obj)) {
        map.set(k, obj[k]);
    }
    return map;
}
let demoMap = new Map([["x", 100], ["y", 200]]);
let objFromMap = mapToObj(demoMap);
console.log("\nObject from Map:", objFromMap);

let mapFromObj = objToMap({p: 5, q: 7});
console.log("Map from Object:", mapFromObj);

console.log("\n=== End of JavaScript Map Demo ===");

