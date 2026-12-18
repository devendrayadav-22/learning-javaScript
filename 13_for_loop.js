// A Loop is used to execute a block of code repeatedly without writing the sam ecode multiple times.

//---------For loop------------

// A for loop is commonly used when we know how many times we want to execute the code.

// Syntax:
// for (initialization; condition; update) {
//     code to execute
// }

// Initialization: Executes once at the beginning.
// Condition: Checked before every iteration.
// Update: Executes after every completed iteration.

/*
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
*/

// -------- Nested For Loop --------

// A loop inside another loop is called a nested loop.

/*
for (let i = 1; i <= 3; i++) {
    console.log(`Outer loop: ${i}`);

    for (let j = 1; j <= 3; j++) {
        console.log(`Inner loop: ${j}`);
    }
}
*/

// -------- Multiplication Table --------

/*
for (let i = 1; i <= 10; i++) {
    console.log(`5 x ${i} = ${5 * i}`);
}
*/

// -------- Loop Through an Array --------

const heroes = ["Ironman", "Thor", "Spiderman"];

/*
for (let i = 0; i < heroes.length; i++) {
    console.log(heroes[i]);
}
*/

// -------- Break and Continue --------

// break: Terminates the entire loop.

// continue: Skips the current iteration and moves to the next iteration.

/*
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        console.log("5 detected");
        break;
    }

    console.log(i);
}
*/

/*
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        continue;
    }

    console.log(i);
}
*/


//-----for...of loop-----

//for...of is used to iterate over the vlaues of iterable objects.
//Examples of iterables:- Arrays, Strigns, Maps, Sets and Types Arrays.

// Syntax:
// for (const value of iterable) {
//     code to execute
// }

// -------- For...of With Array --------

const numbers = [1, 2, 3, 4, 5];

for (const num of numbres) {
    
}