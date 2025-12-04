// JavaScript Set - In-depth Tutorial

console.log("=== JavaScript Set Demo ===\n");

// 1. Creating a Set
let set1 = new Set();
console.log("Empty set:", set1);

let set2 = new Set([1, 2, 3, 3, 4]);
console.log("Initialized with array, duplicates removed:", set2); // {1,2,3,4}

// 2. Adding values
set1.add(10);
set1.add(20);
set1.add(10); // duplicate
console.log("After adding 10, 20, 10 again:", set1); // {10, 20}

// Chaining add()
set1.add(30).add(40);
console.log("After chaining add:", set1);

// 3. Checking size and existence
console.log("set1 size:", set1.size); // 4
console.log("Does set1 have 20?", set1.has(20)); // true
console.log("Does set1 have 99?", set1.has(99)); // false

// 4. Removing values and clearing
set1.delete(20);
console.log("After deleting 20:", set1);

set1.clear();
console.log("After clear(), set1:", set1);

// 5. Sets accept any types
let mixedSet = new Set();
mixedSet.add(42);
mixedSet.add("hello");
let obj = {x: 9};
mixedSet.add(obj);
mixedSet.add([1,2]);
mixedSet.add([1,2]); // These are two different arrays!
console.log("Mixed set contents:", mixedSet);

// 6. Iteration over Set
console.log("\nIterating over set2 (for...of):");
for (let item of set2) {
    console.log(item);
}

console.log("\nSet forEach:");
set2.forEach((val) => console.log(val));

// 7. Set to Array & Array to Set
let arrFromSet = Array.from(set2);
console.log("\nArray from set2:", arrFromSet);

let setFromArr = new Set(arrFromSet);
console.log("Set from Array:", setFromArr);

// 8. Removing duplicates from an array using Set
let arrWithDupes = [1, 2, 2, 3, 4, 4, 5];
let uniqueArr = [...new Set(arrWithDupes)];
console.log("\nRemove dupes from array:", uniqueArr);

// 9. Set basic operations (Union, Intersection, Difference)
let numsA = new Set([1, 2, 3, 4]);
let numsB = new Set([3, 4, 5, 6]);

// Union
let union = new Set([...numsA, ...numsB]);
console.log("\nUnion of A and B:", union);

// Intersection
let intersection = new Set([...numsA].filter(x => numsB.has(x)));
console.log("Intersection of A and B:", intersection);

// Difference
let difference = new Set([...numsA].filter(x => !numsB.has(x)));
console.log("Difference (A minus B):", difference);

// 10. WeakSet (brief overview, does not prevent garbage-collection)
let ws = new WeakSet();
let o1 = {};
let o2 = {};
ws.add(o1);
ws.add(o2);
// ws.add(2); // Error! Only objects allowed
console.log("\nWeakSet has o1?", ws.has(o1));
o1 = null; // Now o1 can be garbage-collected, ws deletes reference automatically

// 11. Checking Set equivalence
function setsAreEqual(s1, s2) {
    if (s1.size !== s2.size) return false;
    for (let val of s1) {
        if (!s2.has(val)) return false;
    }
    return true;
}
let sA = new Set([1,2,3]);
let sB = new Set([3,2,1]);
console.log("\nAre sets [1,2,3] and [3,2,1] equal by values?", setsAreEqual(sA, sB));

// 12. Edge cases: NaN, +0/-0, reference types
let specialSet = new Set();
specialSet.add(NaN);
specialSet.add(NaN); // Only one NaN
specialSet.add(+0);
specialSet.add(-0); // +0 and -0 treated as same value
console.log("\nSpecial Set:", specialSet);

// 13. Using Set with custom objects
let dog1 = {name: "Rex"};
let dog2 = {name: "Rex"};
let dogs = new Set();
dogs.add(dog1);
dogs.add(dog2); // different objects, so both present
console.log("\nSet of objects: size should be 2:", dogs.size);

// 14. Spread operator with Set
let nums = new Set([1,2,3]);
let numsPlus = [...nums, 4, 5];
console.log("\nUsing spread with Set:", numsPlus);

// 15. Set and JSON
// Sets are not serialized by JSON.stringify
let setJson = new Set([1,2,3]);
console.log("JSON.stringify(set):", JSON.stringify(setJson)); // Outputs '{}'

// To serialize set as array:
function serializeSet(set) {
    return JSON.stringify(Array.from(set));
}
console.log("Set serialized as array in JSON:", serializeSet(setJson));

// 16. Practical: Remove duplicate strings (case-insensitive)
let animals = ["Dog", "Cat", "dog", "Parrot", "cat"];
let uniqueAnimals = Array.from(
    new Set(animals.map(v=>v.toLowerCase()))
);
console.log("\nCase-insensitive unique animals:", uniqueAnimals);

console.log("\n=== End of JavaScript Set Demo ===");
