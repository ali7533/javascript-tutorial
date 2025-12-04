// JavaScript JSON In-Depth Tutorial

// 1. What is JSON?
// JSON (JavaScript Object Notation) is a text-based data format for representing structured data.
// It is widely used for data exchange between server and client in web applications.

console.log("=== JavaScript JSON In-Depth ===");

// 2. JavaScript Object vs JSON
const jsObject = {
    name: "Alice",
    age: 25,
    skills: ["JavaScript", "React", "Node.js"],
    married: false,
    address: { city: "Paris", country: "France" }
};

console.log("JavaScript Object:", jsObject);

// JSON is always a string in text format.
const jsonString = `
{
  "name": "Alice",
  "age": 25,
  "skills": ["JavaScript", "React", "Node.js"],
  "married": false,
  "address": {"city": "Paris", "country": "France"}
}
`;

console.log("JSON String:", jsonString);

// 3. Parsing JSON to JavaScript Object
const parsedObject = JSON.parse(jsonString);
console.log("Parsed Object from JSON:", parsedObject);

// 4. Stringifying JavaScript Object to JSON
const stringifiedJSON = JSON.stringify(jsObject);
console.log("Stringified JSON:", stringifiedJSON);

// 5. Pretty-printing JSON
const prettyJSON = JSON.stringify(jsObject, null, 2);
console.log("Pretty-printed JSON:\n", prettyJSON);

// 6. Handling Errors in Parsing
try {
    const malformed = '{"name": "Bob", age: 31}'; // Invalid JSON (age is not quoted)
    JSON.parse(malformed);
} catch (err) {
    console.log("Parsing error! Reason:", err.message);
}

// 7. Customizing Stringify with Replacer

// Only include name and age
const replacer = ["name", "age"];
const reducedJSON = JSON.stringify(jsObject, replacer, 2);
console.log("Custom replacer:", reducedJSON);

// Or use a function to modify output
const customReplacer = (key, value) => {
    if (typeof value === 'string') {
        return value.toUpperCase();
    }
    return value;
};
console.log("Custom replacer function:", JSON.stringify(jsObject, customReplacer, 2));

// 8. Customizing Parse with Reviver

const revivedObject = JSON.parse(jsonString, (key, value) => {
    if (key === "name") {
        return value + " (parsed)";
    }
    return value;
});
console.log("Custom JSON.parse reviver:", revivedObject);

// 9. Values Supported in JSON

