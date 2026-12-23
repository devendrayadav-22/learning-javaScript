
//-------------Inheritance-------------

// Inheritance allows a child class to reuse the properties and methods of a parent class.

// extends is used to inherit from another class.

// super() calls the parent class constructor.

// In a child constructor, super() must be called
// before accessing this.

/*
class User {

    constructor(username) {
        this.username = username;
    }

    logMe() {
        console.log(`Username: ${this.username}`);
    }
}

class Teacher extends User {

    constructor(username, email, password) {
        super(username);

        this.email = email;
        this.password = password;
    }

    addCourse() {
        console.log(`Course added by ${this.username}`);
    }
}

const teacher = new Teacher(
    "Devendra", "dev@example.com", "1234"
);

teacher.logMe();
teacher.addCourse();

const user = new User("Rahul");
user.logMe();

// user.addCourse(); // TypeError
// Parent class cannot access child-specific methods.
*/


//-------------instanceof-------------

// Checks whether a constructor's prototype exists in an object's prototype chain.


// console.log(teacher instanceof Teacher); // true
// console.log(teacher instanceof User);    // true
// console.log(user instanceof Teacher);    // false


//-------------Encapsulation-------------

// Encapsulation combines data and methods together and controls access to internal data.

// In JavaScript, # is used to declare private fields.

// Private fields cannot be directly accessed from outside the declaring class.

/*
class BankAccount {

    #balance = 0;

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
        }
    }

    withdraw(amount) {
        if (amount > 0 && amount <= this.#balance) {
            this.#balance -= amount;
        } else {
            console.log("Invalid amount");
        }
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount();

account.deposit(5000);
account.withdraw(1000);

console.log(account.getBalance()); // 4000

// console.log(account.#balance); // SyntaxError
*/


//-------------Abstraction-------------

// Abstraction hides internal implementation details and exposes only the necessary functionality.

/*
class CoffeeMachine {

    #boilWater() {
        console.log("Boiling water");
    }

    #addCoffee() {
        console.log("Adding coffee");
    }

    makeCoffee() {
        this.#boilWater();
        this.#addCoffee();

        console.log("Coffee is ready");
    }
}

const machine = new CoffeeMachine();

machine.makeCoffee();
*/

// The user only needs to call makeCoffee().
// Internal operations are hidden from the user.

//-------------Polymorphism-------------

// Polymorphism allows objects to respond differently to the same method call.

//-------------Method Overriding-------------

// When a child class defines a method with the same name as a parent method, it overrides that method.
/*
class Animal {
    sound() {
        console.log("Animal make a sound");
    }
}
class Dog extends Animal{
    sound() {
        console.log("Dog barks");
    }
}
class Cat extends Animal{
    sound() {
        console.log("Cat meows");   
    }
}

const dog = new Dog();
const cat = new Cat();

dog.sound() //Dog barks
cat.sound() //Cat meows
*/

// super.methodName() calls a parent class method.


class Animal {

    sound() {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {

    sound() {
        super.sound();
        console.log("Dog barks");
    }
}

const dog = new Dog();
dog.sound();