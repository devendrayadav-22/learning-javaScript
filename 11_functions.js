//A function in JavaScript is a reusable block of code designed to perform a specific task. We define it once and invoke (call) it whenever you need that task executed—avoiding repetition and keeping code organized.

function sayName() {
  console.log("D");
  console.log("E");
  console.log("V");
  console.log("E");
  console.log("N");
  console.log("D");
  console.log("R");
  console.log("A");
}
// sayName  // Funtion reference
// sayName(); // Function call

//--------sum of two numbers-----
function printSum(num1, num2) {
  console.log(num1 + num2);
}
// printSum(2, 3);

// const sumResult = printSum(2, 4);// if we print the result it is undefined, because function return nothing.

// printSum(2 , "a")// output 2a problem solve using conditions

//-------function return value--------
function addTwoNumbers(num1, num2) {
  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return "Please enter valid numbers";
  }
  // let result = num1 + num2;
  // return result;

  return num1 + num2;
}

const result = addTwoNumbers(2, 4);
// console.log(result);

// console.log(addTwoNumbers(2, "a"));
// Output: Please enter valid numbers

//---------function with string parameter and default value------
function loginUserMessage(username = "sheru") {
  if (!username) {
    console.log("please enter a username");
    return;
  }
  return `${username} just logged in`;
}
// console.log(loginUserMessage("Devendra"));
// console.log(loginUserMessage());

// Default parameters are used when an argument  is omitted or explicitly set to undefined.

//------rest operator------
// Rest parameter collects remaining arguments into a single array.

function calculateCartPrice(...num1) {
  return num1;
}

// console.log(calculateCartPrice(200, 300, 400, 500));

// Another example:
// function calculateCartPrice(val1, val2, ...num) {
//     return num;
// }
// console.log(calculateCartPrice(200, 300, 400, 500));

// -------- Passing Objects to Functions --------

const user = {
  username: "Devendra",
  price: 199,
};

function handleObject(anyobject) {
  console.log(`User is ${anyobject.username} and price is ${anyobject.price}`);
}
// handleObject(user);
// handleObject({
//     username: "deva",
//     price: 399
// });

// -------- Passing Arrays to Functions --------

const myNewArray = [200, 300, 400, 600];
function returnSecondValue(getArray) {
  return getArray[1];
}
// console.log(returnSecondValue(myNewArray));
// Output: 300

// -------- Scope --------

// Scope determines where variables and functions can be accessed.

// 1. Global Scope:
// Accessible throughout the relevant environment.

// 2. Function Scope:
// Variables declared inside a function using let are accessible within that function.

// 3. Block Scope:
// Variables declared using let and const are accessible within their block.

/*
const globalValue = 100;

function checkScope() {
    const functionValue = 200;

    if (true) {
        let blockValue = 300;

        console.log(globalValue);
        console.log(functionValue);
        console.log(blockValue);
    }

    // console.log(blockValue);
    // ReferenceError
}

checkScope();

// console.log(functionValue);
// ReferenceError
*/

//-----------------arrow function and this keyword-----
// In regular functions, the value of this depends on how the function is called.

// In an object method called through the object, this usually refers to that object.

// In a browser's classic script, top-level this refers to the global window object.

// In JavaScript modules, top-level this is undefined.

const userr = {
  username: "Devendra",
  price: 99,
  welcomeMessage: function () {
    console.log(`${this.username}, welcome to website`);
    // console.log(this);
  },
};
// userr.welcomeMessage();

// userr.username = "deva";
// userr.welcomeMessage();

// console.log(this);

// -------- this Inside Regular Functions --------

function chai() {
  // this can be used inside functions. However, local variables do not automatically become properties of this.
  let username = "Devendra";
//   console.log(this);
//   console.log(this.username); Optional chaining prevents an error when this is undefined or null.
}
chai();

// -------- Arrow Function --------
// Arrow functions do not have their own this. They inherit this from the surrounding scope.
const addTwo = (num1, num2) => {
  return num1 + num2;
};
// console.log(addTwo(2, 3));

//------implicit return when single line of instruction------
const addThree = (num1, num2, num3) => num1 + num2 + num3;
// console.log(addThree(2,3,4));

//---------Returning  a object------
// Object literals must be wrapped in parentheses when using implicit return.
const nameuser = (username) => ({ username: username });
// console.log(nameuser("Dev"));

//---------Immedialty Invoked function Expressions (IIFE)-------
// An IIFE is a function that executes immediately after it is defined.

// It creates its own scope and helps avoid unnecessary global variables.


(function chai() { 
  //named IIFE
//   console.log("DB connected");
})(); 
// Semicolon separates consecutive IIFEs and prevents unwanted parsing issues.

// Arrow Function IIFE
// Added missing namee parameter.Previously namee was not defined,which caused a ReferenceError.

(() => {
//   console.log(`DB CONNECTED TWO ${namee}`);
})("Dev");
