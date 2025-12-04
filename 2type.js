/*
JavaScript has 8 Datatypes
A JavaScript variable can hold 8 types of data:

Type	Description
String	A text of characters enclosed in quotes
Number	A number representing a mathematical value
Bigint	A number representing a large integer
Boolean	A data type representing true or false
Object	A collection of key-value pairs of data
Undefined	A primitive variable with no assigned value
Null	A primitive value representing object absence
Symbol	A unique and primitive identifier
*/
// String
let color = "Yellow";
let lastName = "Johnson";

// Number
let length = 16;
let weight = 7.5;

// BigInt
let x = 1234567890123456789012345n;
let y = BigInt(1234567890123456789012345)

// Boolean
let x2 = true;
let y2 = false;

// Object
const person = {firstName:"John", lastName:"Doe"};

// Array object
const cars = ["Saab", "Volvo", "BMW"];

// Date object
const date = new Date("2022-03-25");

// Undefined
let x3;
let y3;

// Null
let x4 = null;
let y4 = null;

// Symbol
const x5 = Symbol();
const y5 = Symbol();
console.log(color);
console.log(lastName);
console.log(length);
console.log(weight);
console.log(x);
console.log(y);
console.log(x2);
console.log(y2);
console.log(person);
console.log(cars);
console.log(date);
console.log(x3);
console.log(y3);
console.log(x4);
console.log(y4);
console.log(x5);
console.log(y5);

let type1 = typeof "";
let type2 = typeof "John";
let type3 = typeof "John Doe";
let type4 = typeof 0;
let type5 = typeof 314;
let type6 = typeof 3.14;
let type7 = typeof (3);
let type8 = typeof (3 + 4);
let type9 = typeof true;
let type10 = typeof false;
let type11 = typeof person;
let type12 = typeof cars;
let type13 = typeof date;
let type14 = typeof x3;     // undefined
let type15 = typeof y3;     // undefined
let type16 = typeof x4;     // object (typeof null returns 'object' in JS)
let type17 = typeof y4;     // object
let type18 = typeof x5;     // symbol
let type19 = typeof y5;     // symbol

console.log(type1);
console.log(type2);
console.log(type3);
console.log(type4);
console.log(type5);
console.log(type6);
console.log(type7);
console.log(type8);
console.log(type9);
console.log(type10);
console.log(type11);
console.log(type12);
console.log(type13);
console.log(type14);
console.log(type15);
console.log(type16);
console.log(type17);
console.log(type18);
console.log(type19);

let x6 = 123e5;    // 12300000
let y6 = 123e-5;   // 0.00123
console.log(x6,y6)