// JavaScript mein Singleton ka matlab hai aisa object jiska sirf ek hi instance (copy) poore application mein create hota hai. Jab bhi aap us object ko access karte hain, aapko hamesha wahi ek single object milta hai—har baar naya object nahi banta.  ** when object created usign constructor, ** if object created usign literal { using key : value pair }it is not singleton.

const symbol = Symbol("key1");

const Student = {
    name: "Dev",
    "full name" : "Devendra yadav", // we cant access is using .(dot) operator we have to use [] square brackets
    age: 18,
    sySym: "key1symbol", // this is not used as symbol here it uses as string, typeof string
    [symbol] : "myKey1",  // typeof is symbol not string
    email : "deven@gmail.com",
    grade: "A",
    CGPA: 8.67
};
//------access vales ---------
// console.log(Student["age"]);
// console.log(Student.name);
// console.log(Student["full name"]);
// console.log(Student.full name)  // not alloweded
// console.log(Student.symbol); //undefined
// console.log(Student[symbol]);

//------change vlaues--------
/*Student.age = Student["age"] + 1;
Student.age = 21;
Student.grade = "A+";*/

//------insert new key and value------
/*Student.location = "Indore";
console.log(Student)*/

// using freeze -- freeze the object means not excute chage after freeze
/*Student.email = "devendra@chatgpt.com";
Object.freeze(Student);
Student.email = "devenra@google.com";
console.log(Student);*/

//-----adding a function------------
/*Student.greeting = function () {
    console.log(`Hello ${this["full name"]}`);
}
console.log(Student.greeting()) */



// ****** --Singleton-------******

const tinderUser = new Object();
tinderUser.id = "123abc";
tinderUser.name = "Sammy";
tinderUser.isloggedIn = false

// console.log(tinderUser);
// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));
// console.log(tinderUser.hasOwnProperty("isLoggedIn"));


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

// const obj3 = Object.assign(obj1, obj2);

// const obj3 = Object.assign({}, obj1, obj2);  // if we have more than 2 objects for merge, more relable and understandable

const obj3 = { ...obj1, ...obj2 };
// console.log(obj3);

//------de structuring of objects----------

const course = {
    courseName : "java script complete",
    preice: "999",
    courseInstructor : "Devendra"
}
console.log(course.courseInstructor);
const {courseInstructor } = course;
// console.log(courseInstructor);
const {courseInstructor : Instructor} = course;
// console.log(Instructor);


