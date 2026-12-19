//----------Map--------
// map() transforms array elements and returns a new array containing the transformed values.

// It does not directly modify the original array.

// Syntax:
// array.map((value, index, array) => {
//     return transformedValue;
// });

const myNumbers = [1, 2, 3, 4, 5];


// -------- Adding 10 to Every Element --------

const newNumbers = myNumbers.map((num) => {
    return num + 10;
});

// console.log(newNumbers);
// Output: [11, 12, 13, 14, 15]


// -------- Using Implicit Return --------

const doubledNumbers = myNumbers.map((num) => num * 2);

// console.log(doubledNumbers);
// Output: [2, 4, 6, 8, 10]


// -------- Square of Every Number --------

const squaredNumbers = myNumbers.map((num) => num ** 2);

// console.log(squaredNumbers);
// Output: [1, 4, 9, 16, 25]


// -------- Map With Array of Objects --------

const students = [
    { name: "Devendra", marks: 85 },
    { name: "Rahul", marks: 70 },
    { name: "Aman", marks: 90 }
];

const studentNames = students.map((student) => student.name);

// console.log(studentNames);
// Output: ["Devendra", "Rahul", "Aman"]

//--------Filter Method-----

// filter() returns a new array containing elements that satisfy a given condition.

// If the callback returns a truthy value, the element is included in the new array.

// Syntax:
// array.filter((value, index, array) => {
//     return condition;
// });

const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];


// -------- Numbers Greater Than 4 --------

const filteredNumbers = nums.filter((num) => num > 4);

// console.log(filteredNumbers);
// Output: [5, 6, 7, 8, 9, 10]


// -------- Finding Even Numbers --------

const evenNumbers = nums.filter((num) => num % 2 === 0);

// console.log(evenNumbers);
// Output: [2, 4, 6, 8, 10]


// -------- Finding Odd Numbers --------

const oddNumbers = nums.filter((num) => num % 2 !== 0);

// console.log(oddNumbers);
// Output: [1, 3, 5, 7, 9]


// -------- Filter Using Explicit Return --------

const greaterNumbers = nums.filter((num) => {
    return num > 5;
});

// console.log(greaterNumbers);
// Output: [6, 7, 8, 9, 10]


// If we use curly braces in an arrow function,we need an explicit return to return a value.

// -------- Filter Using forEach --------

// We can achieve similar results using forEach,/ but we need to create an array manually.

const resultArray = [];

nums.forEach((num) => {
    if (num > 4) {
        resultArray.push(num);
    }
});

// console.log(resultArray);
// Output: [5, 6, 7, 8, 9, 10]


// -------- Filter With Array of Objects --------

const books = [
    { title: "Book One", genre: "History", year: 2005 },
    { title: "Book Two", genre: "Science", year: 2010 },
    { title: "Book Three", genre: "History", year: 2015 },
    { title: "Book Four", genre: "Fiction", year: 2020 },
    { title: "Book Five", genre: "Science", year: 2022 }
];

const historyBooks = books.filter((book) => {
    return book.genre === "History";
});

// console.log(historyBooks);


// -------- Filter With Multiple Conditions --------

const selectedBooks = books.filter((book) => {
    return book.year >= 2010 && book.genre === "Science";
});

// console.log(selectedBooks);

// Output:
// Book Two and Book Five objects.

//-------Method Chaining--------
// Method chaining means calling multiple methods one after another.

// Since map() and filter() return arrays, we can chain them together.

const chainNumbers = [1, 2, 3, 4, 5];

const chainResult = chainNumbers
    .map((num) => num * 10)
    .map((num) => num + 1)
    .filter((num) => num >= 31);

// console.log(chainResult);

// Step 1: [10, 20, 30, 40, 50]
// Step 2: [11, 21, 31, 41, 51]
// Step 3: [31, 41, 51]

// Final Output: [31, 41, 51]

//------Reduce---------------
// combines them into a single final result.

// The result can be a number, string, object, array or any other value.

// Syntax:
// array.reduce((accumulator, currentValue) => {
//     return updatedAccumulator;
// }, initialValue);

// accumulator = Result accumulated so far.
// currentValue = Current array element.
// initialValue = Starting value of accumulator.

// -------- Sum of Array Elements --------

const reduceNumbers = [1, 2, 3, 4, 5];

const total = reduceNumbers.reduce(function (acc, curr) {
    // console.log(`Accumulator: ${acc}, Current: ${curr}`);
    return acc + curr;
}, 0);

// console.log(total);
// Output: 15

// -------- Reduce Using Arrow Function --------

const myTotal = reduceNumbers.reduce(
    (acc, curr) => acc + curr, 0
);

// console.log(myTotal);

// -------- Multiplication Using Reduce --------

const product = reduceNumbers.reduce(
    (acc, curr) => acc * curr, 1
);

// console.log(product);
// Output: 120

// -------- Shopping Cart Example --------

const shoppingCart = [
    {
        courseName: "JavaScript",
        price: 999
    },
    {
        courseName: "Python",
        price: 1499
    },
    {
        courseName: "Web Development",
        price: 2999
    }
];

const priceToPay = shoppingCart.reduce((acc, item) => {
    // console.log(item);
    // console.log(item.price);
    
    return acc + item.price;
}, 0);
console.log(priceToPay);

// -------- Reduce Without Initial Value --------

// If no initial value is provided, reduce() uses the first existing array element as the initial accumulator. Processing starts from the next element.

const withoutInitial = [10, 20, 30].reduce(
    (acc, curr) => acc + curr
);

// console.log(withoutInitial);
// Output: 60

// An empty array without an initial value will throw a TypeError.

// [].reduce((acc, curr) => acc + curr);

// It is generally safer to provide an appropriate initial value.

//--------Usage of these methods with converstion--------
// -------- Methods With Typed Arrays --------

const typedArray = new Int32Array([1, 2, 3]);

const typedResult = typedArray.map((num) => num * 2);

// console.log(typedResult);
// Output: Int32Array(3) [2, 4, 6]
// -------- Methods With Plain Objects --------

// Plain objects do not directly have these four methods.

const prices = {
    html: 100,
    css: 200,
    javascript: 300
};

// Convert object values into an array.

const totalPrice = Object.values(prices).reduce(
    (acc, curr) => acc + curr, 0
);

// console.log(totalPrice);
// Output: 600

// -------- Methods With Strings --------

// Strings do not directly have these methods. We can convert a string into an array.

const myName = "Devendra";

const letters = Array.from(myName).map(
    (char) => char.toUpperCase()
);

// console.log(letters);
// Output: ["D", "E", "V", "E", "N", "D", "R", "A"]