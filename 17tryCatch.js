// JavaScript try...catch Demo in Detail

console.log("=== JavaScript try...catch Demo ===\n");

// 1. Basic try...catch
try {
    let x = 10;
    let y = x / 0; // Division by zero is NOT an error in JS
    console.log("10 / 0 =", y); // Prints Infinity
    let z = someUndefinedVar;   // ReferenceError here!
    console.log("This won't run:", z);
} catch (err) {
    console.log("Caught error:", err.message); // err is an Error object
}

console.log("\n--- After basic try...catch ---");

// 2. What is caught? (Only run-time errors inside try block)
try {
    JSON.parse('{"badJson": }'); // Syntax error in JSON, will throw
    console.log("This will not execute");
} catch (error) {
    console.log("Caught JSON parse error:", error.message);
}

// 3. try...catch does NOT catch parse-time (syntax) errors
// The next line (if uncommented) would cause script to fail at load time!
// try {
//     eval('foo bar');
// } catch (err) {
//     console.log("Caught eval syntax error:", err.message);
// }

// 4. finally block always runs
function testFinally(val) {
    try {
        if (val < 0) throw new RangeError("Value must be non-negative!");
        console.log("Value is fine:", val);
    } catch (e) {
        console.log("In catch:", e.name, e.message);
    } finally {
        console.log("In finally (cleanup code can go here)");
    }
}
testFinally(5);
testFinally(-3);

console.log("\n--- After try...catch...finally ---");

// 5. Nested try...catch and rethrowing errors
try {
    try {
        throw new Error("Inner Error!");
    } catch (e) {
        console.log("Inner catch:", e.message);
        throw e; // Rethrow to outer catch
    }
} catch (e2) {
    console.log("Outer catch got:", e2.message);
}

console.log("\n--- Nested try...catch demo ---");

// 6. Custom error types
class CustomError extends Error {
    constructor(msg) {
        super(msg);
        this.name = "CustomError";
    }
}
function mightThrow(val) {
    if (val === "bad") throw new CustomError("Custom problem occurred!");
    else if (val === null) throw new TypeError("Null is not allowed!");
    return "OK";
}
try {
    console.log("Result:", mightThrow("bad"));
} catch (err) {
    if (err instanceof CustomError) {
        console.log("Caught CustomError:", err.message);
    } else if (err instanceof TypeError) {
        console.log("Caught TypeError:", err.message);
    } else {
        console.log("Other error:", err);
    }
}

try {
    console.log("Result:", mightThrow(null));
} catch (err) {
    if (err instanceof CustomError) {
        console.log("Caught CustomError:", err.message);
    } else if (err instanceof TypeError) {
        console.log("Caught TypeError:", err.message);
    } else {
        console.log("Other error:", err);
    }
}

// 7. Use cases: Defensive coding for JSON parsing
function parseUser(jsonStr) {
    try {
        let obj = JSON.parse(jsonStr);
        if (!obj.name) throw new Error("Missing property: name");
        return obj;
    } catch (e) {
        console.log("Error parsing user:", e.message);
        return null;
    }
}
console.log("\nParse correct JSON:", parseUser('{"name":"Bob"}'));
console.log("Parse bad JSON:", parseUser('{"name": '));
console.log("Parse missing property:", parseUser('{"age":10}'));

// 8. 'catch' parameter is optional in ES2019+ (rare, for side-effects)
try {
    throw new Error("No catch param used!");
} catch {
    console.log("Caught an error, no access to error object (ES2019+)");
}

console.log("\n=== End of try...catch Demo ===");

