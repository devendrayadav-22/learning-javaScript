//-------------Object Oriented Programming (OOP)-------------
// OOP is a programming approach based on objects.
// Objects contain properties (data) and methods (functions).

//-------------Object Literal-------------
// An object is a collection of properties and methods.

// const student = {
//     name: "Devendra",
//     age: 20,

//     greeting: function () {
//         console.log(`Hello ${this.name}`);
//     }
// };

// console.log(student.name);
// student.greeting();

//-------------Class-------------

// A class is a blueprint for creating objects.
// The class keyword is used to define a class.

// class Student {
//     name = "Devendra";
//     age = 20;

//     greeting() {
//         console.log(`Hello ${this.name}`);
//     }
// }

// const studentOne = new Student();
// console.log(studentOne.name);
// studentOne.greeting();

// Both objects are separate instances of the same class.

//-------------Constructor-------------

// A constructor is a special method of a class.
// It is automatically called when an object is created using the new keyword.
// It is mainly used to initialize object properties.
// A class can have only one constructor.

// class Student {

//     constructor(name, age, email) {
//         this.name = name;
//         this.age = age;
//         this.email = email;
//     }

//     greeting() {
//         console.log(`Hello ${this.name}`);
//     }
// }
// const studentOne = new Student(
//     "Devendra", 20, "dev@example.com"
// );

// const studentTwo = new Student(
//     "Rahul", 21, "rahul@example.com"
// );
// console.log(studentOne);
// console.log(studentTwo);

// studentOne.greeting();
// studentTwo.greeting();

//-------------this Keyword-------------

// In a constructor, this refers to the newly created object.
// This referes to the current instance.
// In a regular method called using object.method(), this refers to the object calling the method.

// class User {

//     constructor(username) {
//         this.username = username;
//     }

//     printUsername() {
//         console.log(this.username);
//     }
// }

// const userOne = new User("Devendra");
// const userTwo = new User("Rahul");

// userOne.printUsername(); // Devendra
// userTwo.printUsername(); // Rahul

//-------------new Keyword-------------

// When we create an object using new:

// 1. A new object is created.
// 2. Its prototype is linked to the constructor's prototype.
// 3. The constructor executes with this referring to the object.
// 4. The new object is normally returned.

// If the constructor explicitly returns another object, that object may be returned instead.


// const user = new User("Devendra");
// console.log(user);


//-------------Class Methods-------------

// Methods are functions defined inside a class.
// We do not use the function keyword for class methods.

/*
class User {

    constructor(username, password) {
        this.username = username;
        this.password = password;
    }

    greeting() {
        return `Hello ${this.username}`;
    }

    changeUsername(newUsername) {
        this.username = newUsername;
    }

    uppercaseUsername() {
        return this.username.toUpperCase();
    }
}

const user = new User("devendra", "1234");

console.log(user.greeting());
console.log(user.uppercaseUsername());

user.changeUsername("Dev");

console.log(user.username);
*/


//-------------static Keyword-------------

// Static properties and methods belong to the class itself, not to its individual instances.

// They are accessed using the class name.

/*
class User {

    static role = "Student";

    constructor(username) {
        this.username = username;
    }

    static createId() {
        return Math.floor(Math.random() * 1000);
    }
}

const user = new User("Devendra");

console.log(User.role);
console.log(User.createId());

// user.createId(); // TypeError
// Static methods are not directly accessible on instances.
*/


//-------------Getter and Setter-------------

// get is used to access a property through a method. set is used to update a property through a method.

// Getters and setters are accessed like normal properties, without using parentheses.

// A getter takes no parameters.
// A setter takes exactly one parameter.

/*
class User {

    #email;

    constructor(email) {
        this.email = email;
    }

    get email() {
        return this.#email;
    }

    set email(value) {

        if (value.includes("@")) {
            this.#email = value;
        } else {
            console.log("Invalid email");
        }
    }
}

const user = new User("dev@example.com");

console.log(user.email); // Getter

user.email = "dev@google.com"; // Setter

console.log(user.email);

user.email = "invalid-email";
*/

// Using a separate backing field prevents infinite recursion inside getters and setters.


