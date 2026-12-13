const myDate = new Date();
// console.log(myDate.toDateString());
// console.log(myDate.toISOString());
// console.log(myDate.toJSON());
// console.log(myDate.toLocaleDateString());
// console.log(myDate.toLocaleString());
// console.log(myDate.toLocaleTimeString());
// console.log(myDate.toString());
// console.log(myDate.toTimeString());
// console.log(myDate.toUTCString());
// console.log(typeof myDate);

// ----output
// Sat Dec 12 2026
// 2026-12-12T02:56:18.036Z
// 2026-12-12T02:56:18.036Z
// 12/12/2026
// 12/12/2026, 8:26:18 AM
// 8:26:18 AM
// Sat Dec 12 2026 08:26:18 GMT+0530 (India Standard Time)
// 08:26:18 GMT+0530 (India Standard Time)
// Sat, 12 Dec 2026 02:56:18 GMT
// object


let myCreatedDate = new Date(2026, 11, 15);
// let myCreatedDate = new Date(2027, 0, 15, 5, 3);
// console.log(myCreatedDate.toDateString());
// console.log(myCreatedDate.toString());

let myTimeStamp = Date.now()

// console.log(myTimeStamp); //time in mili seconds form 1 jan 1970
// console.log(myCreatedDate.getTime()); //this is in miliseconds
// console.log(Math.floor(Date.now() / 1000)); // date in secods instand of mili seconds


let newDate = new Date();
console.log(newDate.getDate());
console.log(newDate.getDay());
console.log(newDate.getMonth());  // remeber start form 0 not 1

newDate.toLocaleString('default', {
    weekday : "long",
})







