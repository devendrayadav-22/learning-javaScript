// ---------While loop------

// A while loop executes repeatdedly as long as its condition remians truthy. The condition is checked before execution.
// If the condition is initially false, the loop will not execute even once.

// Syntax:
// while (condition) {
//     code to execute
// }

/*
let index = 1;

while (index <= 5) {
    console.log(index);
    index++;
}
*/

// -------- While Loop With Array --------

const myArray = ["HTML", "CSS", "JavaScript"];

/*
let arr = 0;

while (arr < myArray.length) {
    console.log(myArray[arr]);
    arr++;
}
*/

// Always ensure that the loop condition can ecentually becone false. Otherwise, it may create an infnite loop.


//---------Do-While loop----------

// A do-while loop executes the code first and checks the condition aftewards. Therefore, it executes at least once even if the conditon is initially false.

// Syntax:
// do {
//     code to execute
// } while (condition);

/*
let score = 1;

do {
    console.log(`Score is ${score}`);
    score++;
} while (score <= 5);
*/


// -------- Condition Initially False --------

/*
let score = 11;

do {
    console.log(`Score is ${score}`);
    score++;
} while (score <= 10);
*/

// Output: Score is 11
// Executes once even though condition is false.

