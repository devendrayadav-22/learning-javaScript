const myArr = [0, 1, 2, 3, 4, 5];
// const fruits = ["orange", "apple", "papaya", "banana", "grap"];  //declaration of arrray
// console.log(fruits);
// console.log(fruits[2]);

const myArr2 = new Array(1, 2, 3, 4, 5, 6);
// console.log(myArr2[0]);

// // ----oprations on array---
// console.log(myArr.pop()); //remove last element
// console.log(myArr.push(34)); //insert element at last position of array
// console.log(myArr.unshift(23)); //insert element at 0 index
// console.log(myArr.shift()); //remove element from 0 index
// console.log(myArr.includes(5)); //true
// console.log(myArr.includes(33)); // false
// console.log(myArr.indexOf(4)); //give index of element
// console.log(myArr.indexOf(33));// -1 menas element not found in array
// console.log(myArr.join()); //convert array in string
// console.log(myArr);
// console.log(typeof myArr);  //type of original array 

let fal = ["orange", "apple", "papaya", "banana", "grap"];
// console.log(fal);

const myArrA = fal.slice(1, 4);
// console.log("used slice :- " +  fal); //this is convert the array in string followin type conversion rules
console.log("used slice :- ", fal);   //original array after using slice
// console.log(myArrA);

const myArrB = fal.splice(1, 4);
// console.log("used splice :- ", fal);  //original array after using splice, splice change the original array but slice not.
// console.log(myArrB);

const marval_heros = ["Spiderman", "Thor", "Dr.Strange", "Hulk"];
const dc_heros = ["superman", "flash", "batman"];
// marval_heros.push(dc_heros);   //It insert dc_heros array in marval_heros - array inside array
// console.log(marval_heros);
// console.log(marval_heros[4]);

// const allHeros = marval_heros.concat(dc_heros);
// console.log(allHeros);

// --------spread-------
// const all_new_heros = [...marval_heros, ...dc_heros];
// console.log(all_new_heros);

// ----------flat--------
// const nested_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]];
// const flat_array = nested_array.flat[Infinity];
// console.log(flat_array);

// console.log(Array.isArray("Devendra"));
// console.log(Array.from("Devendra"));
// console.log(Array.from({name : "Devendra"})); //here we have to clear array used which attribute key or value in creation of array, here it return an empty array

let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1, score2, score3));

