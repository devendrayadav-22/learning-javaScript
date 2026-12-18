// Control Flow determines the order in which statements are executed in a program.

// Using conditions, we can decide which block of code should execute.

// -------- If, Else If and Else --------

// const age = 18;
// if (age < 18) {
//     console.log("Your are under 18.");
// }
// else if (age >= 18 && age < 45) {
//     console.log("You are eligible you can enter in this event");
// }
// else {
//     console.log("Your age is greater than 45 you are no eligible.");

// }

//--------switch-----
// Switch is used to execute different blocks of code based on a matching case.

/*
const month = 3;

switch (month) {
    case 1:
        console.log("January");
        break;

    case 2:
        console.log("February");
        break;

    case 3:
        console.log("March");
        break;

    case 4:
        console.log("April");
        break;

    case 5:
        console.log("May");
        break;

    case 6:
        console.log("June");
        break;

    case 7:
        console.log("July");
        break;

    case 8:
        console.log("August");
        break;

    case 9:
        console.log("September");
        break;

    case 10:
        console.log("October");
        break;

    case 11:
        console.log("November");
        break;

    case 12:
        console.log("December");
        break;

    default:
        console.log("No matching month found.");
}
*/
//Switch uses strict equality for matching.Break stops execution from falling through into the next case.
// default executes when no case matches.

// -------- Truthy and Falsy Values --------

// Truthy values are values that behave like true in a boolean context.

// Falsy values are values that behave like false in a boolean context.

//Falsy values = 0, -0, bigint 0n, "", null, undefined, Nan
// Note: document.all is also a special falsy value in browsers.

//truthy values which surpirce you - "0", "false", " ", [], {}, function(){}

const email = "dev@example.com";

if (email) {
  console.log("Got user email.");
} else {
  console.log("Don't have user email.");
}

//Checking truthy and falsy values.

// console.log(Boolean(0));       // false
// console.log(Boolean("0"));     // true
// console.log(Boolean(false));   // false
// console.log(Boolean("false")); // true
// console.log(Boolean(""));      // false
// console.log(Boolean(" "));     // true
// console.log(Boolean([]));      // true
// console.log(Boolean({}));      // true

// -------- Checking Empty Arrays --------

//An empty array is truthy.
//We use length to check whether it is empty.

/*
const userEmail = [];

if (userEmail.length === 0) {
    console.log("Array is empty.");
}
else {
    console.log("Array is not empty.");
}
*/

// -------- Checking Empty Objects --------

//An empty object is also truthy.

// Object.keys() returns an array of the object's own enumerable string keys.

/*
const emptyObj = {};

if (Object.keys(emptyObj).length === 0) {
    console.log("Object has no enumerable string keys.");
}
else {
    console.log("Object has enumerable string keys.");
}
*/

// -------- Nullish Coalescing Operator (??) --------

// The ?? operator returns the right-hand value only when the left-hand value is null or undefined. Otherwise, it returns the left-hand value.

// Syntax: value ?? defaultValue

let val1;

val1 = 5 ?? 10;
// console.log(val1); // 5

val1 = null ?? 10;
// console.log(val1); // 10

val1 = undefined ?? 15;
// console.log(val1); // 15

val1 = null ?? 10 ?? 20;
// console.log(val1); // 10

val1 = 0 ?? 100;
// console.log(val1); // 0

val1 = false ?? true;
// console.log(val1); // false

val1 = "" ?? "Default";
// console.log(val1); // "" (Empty string)

// -------- Difference Between ?? and || --------

//Logical OR uses the right-hand value when the left-hand value is falsy.

// Nullish Coalescing uses the right-hand value only when the left side is null or undefined.

// console.log(0 || 100);  // 100
// console.log(0 ?? 100);  // 0

// console.log(false || true); // true
// console.log(false ?? true); // false

// console.log("" || "Guest"); // Guest
// console.log("" ?? "Guest"); // ""

// -------- Practical Example of ?? --------

// Imagine that we receive user data from a database or an API.

const user = {
  username: null,
  age: 18,
  score: 0,
};

const username = user.username ?? "Guest";
const score = user.score ?? 100;

// console.log(username); // Guest
// console.log(score);    // 0

// The default value is used for username because it is null.

// Score remains 0 because 0 is a valid value and is not null or undefined.

// -------- Ternary Operator (?) --------

// The ternary operator is a short way of writing a simple if-else expression.

// Syntax: condition ? valueIfTrue : valueIfFalse

const iceTeaPrice = 100;

iceTeaPrice <= 80
  ? console.log("Price is less than or equal to 80.")
  : console.log("Price is greater than 80.");

// -------- Ternary With Variables --------

const userAge = 18;

const eligibility = userAge >= 18 ? "Eligible" : "Not Eligible";

// console.log(eligibility);
// Output: Eligible

// -------- If-Else vs Ternary --------

/*
const marks = 75;

if (marks >= 33) {
    console.log("Pass");
}
else {
    console.log("Fail");
}
*/

// Same logic using ternary operator.

const marks = 75;

const examResult = marks >= 33 ? "Pass" : "Fail";

// console.log(examResult);
// Output: Pass

// -------- Nested Ternary Operator --------

//A ternary inside another ternary.

// Use it carefully because complex nested ternaries can reduce code readability.

const studentMarks = 85;

const grade =
  studentMarks >= 90
    ? "A+"
    : studentMarks >= 75
      ? "A"
      : studentMarks >= 60
        ? "B"
        : studentMarks >= 33
          ? "C"
          : "Fail";

// console.log(grade);
// Output: A
