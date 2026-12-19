// forEach() is an array method used to execute a callback function for each existing element.

// It is not a traditional loop statement.

// A callback is a function passed to another
// function or method.

// Syntax:
// array.forEach((value, index, array) => {
//     code to execute
// });

const coding = ["JS", "Python", "Java", "C++"];

// -------- Using Regular Function --------
// coding.forEach(function (item) {
//     console.log(item);
// });

//-----Using Arrow Function------

// coding.forEach((item) => {
//     console.log(item);
// });

//----------Passing Funtion Reference-------
function printMe(item) {
    console.log(item);
    
}
// coding.forEach(printMe);
//pass the funcition reference not the printMe().

//----------Callback Paramerters------------
// coding.forEach((item, index, arr) => {
//     console.log(item, index, arr);
    
// });


// item  = Current element
// index = Current element index
// arr   = Original array

// -------- Array of Objects --------

const myCoding = [
    {
        languageName: "JavaScript",
        languageFileName: "js"
    },
    {
        languageName: "Python",
        languageFileName: "py"
    },
    {
        languageName: "Java",
        languageFileName: "java"
    }
];

myCoding.forEach((item) => {
    // console.log(item.languageName);
    
});
// -------- Return Value of forEach --------

const values = coding.forEach((item) => {
    return item;
});

// console.log(values); // Output: undefined

// console.log(values);
// Output: undefined

// forEach() always returns undefined.
// Returning a value from its callback does not create a new array.

// break and continue cannot be used to control forEach() like a traditional loop.

// -------- forEach With Map --------

const courses = new Map([
    ["JS", "JavaScript"],
    ["PY", "Python"]
]);

/*
courses.forEach((value, key) => {
    console.log(key, value);
});
*/


// -------- forEach With Set --------

const mySet = new Set([10, 20, 30]);

/*
mySet.forEach((value) => {
    console.log(value);
});
*/


