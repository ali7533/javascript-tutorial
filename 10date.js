// Program to learn JavaScript Date in detail

console.log("=== JavaScript Date Object Demo ===");

// 1. Current date and time
let now = new Date();
console.log("Current date and time:", now);

// 2. Creating Date Objects

// a) Using Date string
let d1 = new Date("2023-12-04T10:30:00");
console.log("Date from string:", d1);

// b) Using year, month (0-11), day, hour, minute, second, ms
let d2 = new Date(2024, 5, 10, 15, 45, 30, 500); // June 10, 2024 (month 5), 15:45:30.500
console.log("Date with numbers:", d2);

// c) Using timestamp (milliseconds since Jan 1, 1970)
let d3 = new Date(0); // Epoch time
console.log("Date from timestamp 0 (epoch):", d3);

let d4 = new Date(1680000000000); // Some arbitrary timestamp
console.log("Date from timestamp 1680000000000:", d4);

// 3. Getting date components
console.log("\n=== Getting Date Parts ===");
console.log("Year:", now.getFullYear());
console.log("Month (0-11):", now.getMonth());
console.log("Date (Day of Month):", now.getDate());
console.log("Day of Week (0=Sun):", now.getDay());
console.log("Hours:", now.getHours());
console.log("Minutes:", now.getMinutes());
console.log("Seconds:", now.getSeconds());
console.log("Milliseconds:", now.getMilliseconds());

// 4. Setting date components
let setDate = new Date();
setDate.setFullYear(2000);
setDate.setMonth(0); // January
setDate.setDate(1);
setDate.setHours(12);
setDate.setMinutes(0);
setDate.setSeconds(0);
console.log("\nAfter setting date parts:", setDate);

// 5. Parsing date strings
let parsed = Date.parse("2024-06-10T15:30:00");
console.log("\nParsed timestamp of '2024-06-10T15:30:00':", parsed);
console.log("Date from parsed timestamp:", new Date(parsed));

// 6. Formatting dates as strings
console.log("\n=== Date String Formats ===");
console.log("toString():", now.toString());
console.log("toDateString():", now.toDateString());
console.log("toTimeString():", now.toTimeString());
console.log("toLocaleString():", now.toLocaleString());
console.log("toLocaleDateString():", now.toLocaleDateString());
console.log("toLocaleTimeString():", now.toLocaleTimeString());
console.log("toUTCString():", now.toUTCString());
console.log("toISOString():", now.toISOString());

// 7. Getting and setting time (in ms)
console.log("\nTime in ms since Epoch:", now.getTime());
now.setTime(1599999999999);
console.log("Set time to 1599999999999 ms:", now);

// 8. Auto-correction (overflow in date parts)
let autoDate = new Date(2024, 0, 32); // January 32 becomes Feb 1
console.log("\nAuto-correcting overflow date (2024, 0, 32):", autoDate);

// 9. Date arithmetic
let dateA = new Date(2024, 5, 10);
let dateB = new Date(2024, 5, 5);
let diffMs = dateA - dateB; // difference in ms
let diffDays = diffMs / (1000 * 60 * 60 * 24);
console.log("\nDate difference (2024-6-10) - (2024-6-5):", diffMs, "ms,", diffDays, "days");

// 10. Getting the current timestamp
let ts = Date.now();
console.log("Current timestamp (ms):", ts);

// 11. Measuring elapsed time
console.log("\n=== Measuring Elapsed Time Example ===");
let start = Date.now();
// simulate expensive operation
for (let i = 0; i < 1e6; i++) {}
let end = Date.now();
console.log("Elapsed time for loop (ms):", end - start);

// 12. Custom formatting
function pad(num) {
    return num.toString().padStart(2,"0");
}
function formatDateCustom(date) {
    return date.getFullYear() + "-" + pad(date.getMonth()+1) + "-" + pad(date.getDate()) +
        " " + pad(date.getHours()) + ":" + pad(date.getMinutes()) + ":" + pad(date.getSeconds());
}
console.log("Custom formatted date:", formatDateCustom(new Date()));

// 13. Dates and JSON
let objectWithDate = { event: "Exam", date: new Date(2024, 6, 1) };
let jsonStr = JSON.stringify(objectWithDate);
console.log("\nDate serialized to JSON:", jsonStr);
console.log("Date after JSON.parse:", JSON.parse(jsonStr));

// 14. Validating dates
let invalid = new Date("not-a-date");
console.log("\nInvalid date instance:", invalid);
console.log("Is date valid?", !isNaN(invalid));

// 15. Short challenge: Calculate age from birthdate
function calculateAge(birthDateStr) {
    let birth = new Date(birthDateStr);
    let now = new Date();
    let years = now.getFullYear() - birth.getFullYear();
    let m = now.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) {
        years--;
    }
    return years;
}
console.log("\nAge for '2000-01-01':", calculateAge("2000-01-01"));

// End of Date Demo
console.log("\n=== End of JavaScript Date Demo ===");

