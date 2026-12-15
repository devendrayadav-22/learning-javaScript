// JavaScript mein Singleton ek design pattern hai
// jisme sirf ek hi instance create hona ensure kiya jata hai.

const symbol = Symbol("key1");

const Student = {
    name: "Dev",
    "full name" : "Devendra yadav", // we cant access is using .(dot) operator we have to use [] square brackets
    age: 18,
    sySym: "key1symbol", // this is not used as symbol here it uses as string, typeof string
    [symbol] : "myKey1",  // typeof is symbol not string,lekin value ka type String hai.
    email : "deven@gmail.com",
    grade: "A",
    CGPA: 8.67
};
//------Access values ---------
// console.log(Student["age"]);
// console.log(Student.name);
// console.log(Student["full name"]);

// console.log(Student.full name)  // not alloweded
// console.log(Student.symbol); //undefined

// console.log(Student[symbol]);  //mykey1

// -------- Examples to understand Symbol.

// console.log(typeof symbol);  // symbol

// console.log(typeof Student.sySym);  // string

// console.log(typeof Student[symbol]);  // string

//------change vlaues--------
/*Student.age = Student["age"] + 1;
Student.age = 21;
Student.grade = "A+";
console.log(Student)*/

//------insert new key and value------
/*Student.location = "Indore";
console.log(Student)*/

//-----adding a function------------
/*Student.greeting = function () {
    console.log(`Hello ${this["full name"]}`);
}
Student.greeting() */


// using freeze -- // Object.freeze() prevents adding, deleting, and updating an object's own properties.

// Object.freeze() is shallow. Nested objects are not automatically frozen.

/*Student.email = "devendra@chatgpt.com";
Object.freeze(Student);
Student.email = "devenra@google.com";
console.log(Student);

// Email remains devendra@example.com, In strict mode, changing it throws a TypeError.
*/





// ****** --Object Constructor-------******

const tinderUser = new Object();
tinderUser.id = "123abc";
tinderUser.name = "Sammy";
tinderUser.isloggedIn = false

// console.log(tinderUser);

// console.log(Object.keys(tinderUser)); // Returns an array of enumerable string keys.

// console.log(Object.values(tinderUser)); // Returns an array of enumerable string-keyed values.
// console.log(Object.entries(tinderUser)); // Returns an array of key-value pairs for enumerable string-keyed properties.

// console.log(tinderUser.hasOwnProperty("isloggedIn")); / Checks whether the object has its own property.


//--------acessing nested objects
const regularUser = {
    email: "some@gmail.com",
    fullname : {
        userfullName: {
            firstname: "Devendra",
            lastName : "Yadav"
        }
    }
}

// console.log(regularUser);
// console.log(regularUser.fullname);
// console.log(regularUser.fullname.userfullName.firstname);


//--------mergin objects------
const obj1 = {
    1: "A",
    2 : "B"
}
const obj2 = {
    3: "C",
    4 : "D"
}

// const obj3 = {obj1 , obj2}  // object inside object

// const obj3 = Object.assign(obj1, obj2); // This method modifies the original obj1.

// const obj3 = Object.assign({}, obj1, obj2);  // CHANGED: Using {} as a target creates a new object without modifying the original source objects.

// const obj3 = { ...obj1, ...obj2 };
// console.log(obj3);

// Output:
// { '1': 'A', '2': 'B', '3': 'C', '4': 'D' }

//------Destructuring of Objects----------

const course = {
    courseName : "java script complete",
    price: 999,
    courseInstructor : "Devendra"
}

console.log(course.courseInstructor); //Normal way of access a property

const {courseInstructor } = course; // Object Destructuring
// console.log(courseInstructor);

const {courseInstructor : Instructor} = course; // Object Destructuring with a custom variable name.
// console.log(Instructor);

// -------- Singleton Concept Verification --------

// that new Object() does not create a Singleton.

const firstObject = new Object();
const secondObject = new Object();

// console.log(firstObject === secondObject);
// Output: false
