console.log("=== JavaScript Objects ===");

// 1. Object creation using object literal
const person = {
    name: "Alice",
    age: 30,
    city: "Paris",
    isStudent: false
};

console.log("Person object:", person);

// Accessing properties
console.log("person.name:", person.name);
console.log("person['city']:", person["city"]);

// Adding and modifying properties
person.email = "alice@example.com";
person.age = 31; // modifies existing property
console.log("After adding email and changing age:", person);

// Deleting a property
delete person.isStudent;
console.log("After deleting isStudent:", person);

// 2. Nested objects
const company = {
    name: "TechStars",
    location: {
        city: "London",
        country: "UK"
    },
    employees: 120,
    founder: {
        name: "Bob",
        age: 45
    }
};

console.log("Company nested object:", company);
console.log("Company location city:", company.location.city);

// 3. Object methods (functions as properties)
const calculator = {
    add: function(a, b) { return a + b; },
    subtract(a, b) { return a - b; }, // method shorthand
    multiply: (a, b) => a * b // arrow function as property
};

console.log("Calculator add(3,7):", calculator.add(3, 7));
console.log("Calculator subtract(10,4):", calculator.subtract(10, 4));
console.log("Calculator multiply(5,6):", calculator.multiply(5, 6));

// 4. The 'this' keyword in object methods
const user = {
    username: "carol123",
    greet: function() {
        console.log(`Hello, I am ${this.username}`);
    },
    arrowGreet: () => {
        // Arrow functions don't have their own 'this'
        console.log("Hello from arrowGreet, this.username is:", this.username);
    }
};
user.greet();
user.arrowGreet();

// 5. Enumerating object properties with for...in
console.log("Keys in person:");
for (let key in person) {
    if (person.hasOwnProperty(key)) {
        console.log(`${key}: ${person[key]}`);
    }
}

// 6. Object.keys / Object.values / Object.entries
console.log("Object.keys(person):", Object.keys(person));//returns an arrany of keys
console.log("Object.values(person):", Object.values(person));
console.log("Object.entries(person):", Object.entries(person));

// 7. Copying objects (shallow copy)
const copyPerson = Object.assign({}, person);
copyPerson.name = "Changed Name";
console.log("Original person.name:", person.name);
console.log("Copy person name:", copyPerson.name);

// Using spread syntax
const anotherPerson = { ...person, age: 40 };
console.log("anotherPerson object:", anotherPerson);

// 8. Object destructuring
const { name, email } = person;
console.log(`Destructured name: ${name}, email: ${email}`);

// 9. Checking property existence
console.log("Does person have property 'age'?", "age" in person);
console.log("Does person have property 'isStudent'?", person.hasOwnProperty("isStudent"));

// 10. Object.freeze and Object.seal
const frozenObj = Object.freeze({ a: 1, b: 2 });
frozenObj.a = 99; // No effect
console.log("Frozen object a (should still be 1):", frozenObj.a);

const sealedObj = Object.seal({ x: 10, y: 20 });
sealedObj.x = 100; // Can change existing
sealedObj.z = 50; // Cannot add new
console.log("Sealed object:", sealedObj);

// 11. Creating objects with constructor functions
function Animal(type, name) {
    this.type = type;
    this.name = name;
    this.speak = function() {
        console.log(`${this.name} the ${this.type} says hello!`);
    };
}
const cat = new Animal("cat", "Whiskers");
cat.speak();

// 12. Object.create for prototypal inheritance
const vehicle = {
    wheels: 4,
    drive() {
        console.log(`Driving with ${this.wheels} wheels.`);
    }
};
const car = Object.create(vehicle);
car.brand = "Toyota";
car.drive();
console.log("car brand:", car.brand);
console.log("car wheels:", car.wheels);

// 13. Loop over object entries (for...of with Object.entries)
console.log("Entries of company object:");
for (const [key, value] of Object.entries(company)) {
    console.log(`${key}:`, value);
}

// 14. JSON.stringify and JSON.parse
const book = {
    title: "JavaScript Basics",
    author: "Jane Doe",
    year: 2023
};

const jsonStr = JSON.stringify(book);
console.log("Book as JSON string:", jsonStr);
const parsedBook = JSON.parse(jsonStr);
console.log("Parsed book object:", parsedBook);

// 15. Optional chaining and nullish coalescing
const personWithAddress = {
    name: "Dave",
    address: {
        city: "Tokyo"
    }
};
console.log("Person city (with optional chaining):", personWithAddress.address?.city);
console.log("Person country (defaults to 'Japan'):", personWithAddress.address?.country ?? "Japan");

console.log("=== End of JavaScript Objects Demo ===");
