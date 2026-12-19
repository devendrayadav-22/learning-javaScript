// for...in iterates over enumerable string property keys of an object.

// It can also include inherited enumerable properties from the prototype chain.

// Syntax:
// for (const key in object) {
//     code to execute
// }

// -------- For...in With Object --------

const languages = {
    js: "JavaScript",
    py: "Python",
    cpp: "C++",
    rb: "Ruby"
};

/*
for (const key in languages) {
    console.log(key);
}
*/

// Output: js, py, cpp, rb

/*
for (const key in languages) {
    console.log(`${key} : ${languages[key]}`);
}
*/

// Output:
// js : JavaScript
// py : Python
// cpp : C++
// rb : Ruby


// -------- For...in With Array --------

const programming = ["JS", "Python", "Java"];

/*
for (const key in programming) {
    console.log(key);
}
*/

// Output: "0", "1", "2"
// Array indexes are returned as strings.

/*
for (const key in programming) {
    console.log(programming[key]);
}
*/

// Output: JS, Python, Java

// for...in is generally not recommended for iterating over array values.

// Prefer for...of or forEach() for arrays.