//for...of is used to iterate over the vlaues of iterable objects.
//Examples of iterables:- Arrays, Strigns, Maps, Sets and Types Arrays.

// Syntax:
// for (const value of iterable) {
//     code to execute
// }

// -------- For...of With Array --------

const numbers = [1, 2, 3, 4, 5];
/*
for (const num of numbers) {
    console.log(num);   
}
*/

// -------- For...of With String --------
const greeting = "Hello Devendra";
/*
for (const char of greeting) {
    if (char === " ") {
        continue
    }
    console.log(char);
    
}*/

//Iterates over the characters of the string. Spaces are skipped using continue.

// -------- For...of With Map --------

//Map is a collection of key-value pairs.
//Map keys are unique and can be of any type. Map preserves insertion order.

const countryMap = new Map();

countryMap.set("IN", "India");
countryMap.set("USA", "United States");
countryMap.set("FR", "France");

// Setting an existing key updates its value.
//countryMap.set("IN", "India");

// console.log(countryMap);
//output:- Map(3) { 'IN' => 'India', 'USA' => 'United States', 'FR' => 'France' }
/*
for (const [key, value] of countryMap) {
    console.log(`${key} : ${value}`);
}
*/
// Output:
// IN : India
// USA : United States
// FR : France

// -------- For...of With Set --------

// Set stores unique values.

const uniquesNumbers = new Set([1, 2, 2, 3, 4, 5, 5, 6]);

//console.log(uniquesNumbers);  // Set(6) { 1, 2, 3, 4, 5, 6 }
/*
for (const num of uniquesNumbers) {
    console.log(num);
}
*/
//output - 1,2,3,4,5,6

// -------- For...of With Object --------
// Plain objects are not iterable by default.

const myObject = {
    game1: "GTA",
    game2: "Spider-Man"
};

//console.log(myObject);  //{ game1: 'GTA', game2: 'Spider-Man' }

// for (const value of myObject) {
//     console.log(value);
// }  // TypeError: myObject is not iterable

//We use Object.entries() to convert the object's entries into an iterable array.

/*
for (const [key, value] of Object.entries(myObject)) {
    console.log(`${key} : ${value}`);
}
*/