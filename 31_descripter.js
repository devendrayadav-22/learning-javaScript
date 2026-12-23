const descripter = Object.getOwnPropertyDescriptor(Math, "PI");
// console.log(descripter);

// console.log(Math.PI);
// Math.PI = 5;
// console.log(Math.PI);

const chai = {
    name: "ginger chai",
    price: 250,
    isAvailable : true
}
console.log(chai);

const chaidescripter = Object.getOwnPropertyDescriptor(chai, "name")
console.log(chaidescripter);

Object.defineProperty(chai, "price",{
    writable: false,
    enumerable : true
})
console.log(Object.getOwnPropertyDescriptor(chai, "price"));

