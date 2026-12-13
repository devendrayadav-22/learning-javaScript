const score = 400;
// console.log(score);

const balance = new Number(100); // here we mention type Number
// console.log(balance);

// console.log(balance.toString())
// console.log(balance.toString().length) //convert in string
// console.log(balance.toFixed(2)) //fixed number after decimal

const otherNumber = 23.8966;
// console.log(otherNumber.toPrecision(3));
// console.log(otherNumber.toPrecision(1));
// console.log(otherNumber.toPrecision(2));
// console.log(otherNumber.toPrecision(4));


const hundreds = 10000000;
// console.log(hundreds.toLocaleString('en-IN'));

// ------------------maths----------------------

console.log(Math);
// console.log(Math.abs(-4));
// console.log(Math.abs(4));
// console.log(Math.round(4.5));
// console.log(Math.ceil(4.5));
// console.log(Math.floor(4.5));
// console.log(Math.min(4,5,6,3,2));
// console.log(Math.max(4,5,6,3,2));

// console.log(Math.random());
// console.log((Math.random()*6 )+ 1);  //value 1-6, include decimals, +1 ignore 0
// console.log(Math.random()*10); //value 0-9.99
// console.log(Math.floor(Math.random()*10)+1); //value 1-10
// console.log(Math.random()*100);


const min = 10;
const max = 20;

console.log(Math.floor(Math.random()*(max - min + 1)) + min) //value between min and max,+1 for avoid zero case, +min for altleast ye vlaue to aye


