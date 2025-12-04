// JavaScript Asynchronous Programming - In-depth Tutorial

console.log("=== JavaScript Asynchronous Demo ===\n");

// 1. Synchronous vs Asynchronous

console.log("Synchronous example:");
console.log("Step 1");
console.log("Step 2");
console.log("Step 3");

// Asynchronous example using setTimeout
console.log("\nAsynchronous with setTimeout:");
console.log("Step A");
setTimeout(() => {
    console.log("Step B (delayed 500ms)");
}, 500);
console.log("Step C");

// 2. Callbacks

function fetchDataCallback(url, callback) {
    setTimeout(() => {
        // Simulate data response
        let data = { id: 1, msg: "Hello from " + url };
        callback(data);
    }, 300);
}
console.log("\nCallback Example:");
fetchDataCallback("api/data", function(data) {
    console.log("Received (callback):", data);
});

// Callback hell example
console.log("\nCallback Hell Example:");
fetchDataCallback("api/step1", function(res1) {
    fetchDataCallback("api/step2", function(res2) {
        fetchDataCallback("api/step3", function(res3) {
            console.log("Done chain, step3 data:", res3);
        });
    });
});

// 3. Promises

console.log("\n=== Promises ===");

function fetchDataPromise(url) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (url === "api/fail") reject("Error: Failed to load");
            else resolve({ url, data: "Data from " + url });
        }, 400);
    });
}

fetchDataPromise("api/ok")
    .then(result => {
        console.log("Promise resolved:", result);
        return fetchDataPromise("api/ok2");
    })
    .then(result2 => {
        console.log("Second promise resolved:", result2);
    })
    .catch(error => {
        console.error("Promise error:", error);
    });

// Promise rejection
fetchDataPromise("api/fail")
    .then(data => {
        console.log("Should not log:", data);
    })
    .catch(err => {
        console.error("Caught promise error:", err);
    });

// 4. Chaining Promises

console.log("\nPromise Chain Example:");

function doubleAsync(n) {
    return new Promise(resolve => {
        setTimeout(() => resolve(n * 2), 200);
    });
}

doubleAsync(5)
    .then(doubleAsync)
    .then(doubleAsync)
    .then(result => {
        console.log("Doubled 3 times:", result); // 40
    });

// 5. Promise.all and Promise.race

console.log("\nPromise.all & Promise.race:");

let p1 = fetchDataPromise("one");
let p2 = fetchDataPromise("two");
let p3 = fetchDataPromise("three");

Promise.all([p1, p2, p3]).then(values => {
    console.log("Promise.all results:", values.map(x => x.url));
});

Promise.race([p1, p2, p3]).then(first => {
    console.log("Promise.race first resolved:", first.url);
});

// 6. Async/Await

console.log("\n=== Async/Await ===");

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function asyncFlow() {
    console.log("Start async function");
    let a = await fetchDataPromise("api/async1");
    console.log("Got:", a);
    await wait(200);
    let b = await fetchDataPromise("api/async2");
    console.log("Got:", b);
    return "Async flow complete";
}

asyncFlow().then(msg => {
    console.log(msg);
});

// 7. Error Handling with Async/Await

async function asyncErrorDemo() {
    try {
        let data = await fetchDataPromise("api/fail");
        console.log("This will not execute:", data);
    } catch (err) {
        console.error("Caught async error:", err);
    }
}

asyncErrorDemo();

// 8. Parallel & Sequential Await

async function sequential() {
    console.log("\nSequential:");
    let a = await fetchDataPromise("A");
    let b = await fetchDataPromise("B");
    console.log("Sequential results:", a.url, b.url);
}

async function parallel() {
    console.log("Parallel:");
    let [a, b] = await Promise.all([
        fetchDataPromise("C"),
        fetchDataPromise("D")
    ]);
    console.log("Parallel results:", a.url, b.url);
}

sequential();
parallel();

// 9. Microtasks: Promise.then vs setTimeout

console.log("\nMicrotasks: Promise vs setTimeout");
Promise.resolve().then(() => console.log("Promise.then (microtask)"));
setTimeout(() => console.log("setTimeout (macrotask)"), 0);
console.log("Main code line");

// 10. Practical: Fetch with async/await (Simulated fetch)

async function demoFetch() {
    console.log("\nPractical async/await simulation:");
    let result = await fetchDataPromise("api/user");
    console.log("Simulated fetched data:", result);
}
demoFetch();

// === End of JavaScript Asynchronous Demo ===


