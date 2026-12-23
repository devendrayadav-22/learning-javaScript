
//-------------Synchronous JavaScript-------------

// Executes code one by one in sequential order.
// Each synchronous operation finishes before the next one starts.


// console.log("Task 1");
// console.log("Task 2");
// console.log("Task 3");


// Output: Task 1, Task 2, Task 3

//-------------Asynchronous JavaScript-------------

// Allows operations like timers and network requests to complete later without blocking subsequent code.


// console.log("Task 1");

// setTimeout(function () {
//     console.log("Task 2");
// }, 2000);

// console.log("Task 3");


// Output: Task 1, Task 3, Task 2

//-------------setTimeout-------------

// Executes a function once after a specified delay.
// Time is specified in milliseconds.

// setTimeout(function () {
//     console.log("Hello JavaScript");
// }, 2000);


//-------------setInterval-------------

// Executes a function repeatedly at a specified interval.


// let timer = setInterval(function () {
//     console.log("Hello JavaScript");
// }, 1000);

// // Stops the interval after 5 seconds.
// setTimeout(function () {
//     clearInterval(timer);
// }, 5000);
