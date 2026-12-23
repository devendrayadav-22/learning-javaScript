//-------------Prototype-------------

// JavaScript is a prototype-based language.

// A prototype is an object from which another object can inherit properties and methods.

// Prototypes allow multiple objects to share methods instead of creating separate copies of those methods.

//-------------Prototype with Constructor Function-------------

// function Student(name, age) {
//     this.name = name;
//     this.age = age;
// }

// Student.prototype.greeting = function () {
//     console.log(`Hello ${this.name}`);
// };

// const studentOne = new Student("Devendra", 20);
// const studentTwo = new Student("Rahul", 21);

// studentOne.greeting();
// studentTwo.greeting();

// console.log(studentOne.greeting === studentTwo.greeting);
// true - Both objects share the same method.

//-------------Accessing Prototype-------------

// Object.getPrototypeOf() returns the prototype of a specified object.

// function User(username) {
//     this.username = username;
// }

// const user = new User("Devendra");

// console.log(User.prototype);
// console.log(Object.getPrototypeOf(user));

// console.log(Object.getPrototypeOf(user) === User.prototype);
// true

//-------------Prototype with Class-------------

// Methods defined inside a class are automatically
// stored on the class prototype (except static methods).

/*
class Student {
    constructor(name) {
        this.name = name;
    }

    greeting() {
        console.log(`Hello ${this.name}`);
    }
}

const studentOne = new Student("Devendra");
const studentTwo = new Student("Rahul");

console.log(Student.prototype);
console.log(studentOne.greeting === studentTwo.greeting);
// true
*/


//-------------Prototype Chain-------------

// When a property or method is not found in an object, JavaScript searches for it in its prototype.

// This searching continues through the prototype chain until the property is found or the prototype is null.

/*
const parent = {
    greeting() {
        console.log("Hello from Parent");
    }
};

const child = Object.create(parent);

child.name = "Devendra";

console.log(child.name);
child.greeting();
*/

// Object.create() creates a new object with the specified object as its prototype.




//------------------------

//Funtions  ----___
//              __--------__------>> Object --> Null
//Arrays  ------      __ --
//                __--
//Strings   -----