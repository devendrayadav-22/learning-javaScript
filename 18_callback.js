//-------------Callback Function-------------

// A callback is a function passed as an argument to another function to be executed by that function.
// Callbacks can be synchronous or asynchronous.

// function greeting(name, callback) {
//     console.log(`Hello ${name}`);
//     callback();
// }

// function sayBye() {
//     console.log("Good Bye");
    
// }
// greeting("Dev", sayBye);

//-------------Asynchronous Callback-------------
//Is mein getData ko bataya ja raha hai: "Jab tumhara data aa jaye, tab ye function chala dena."
// function getData(callback) {
//     setTimeout(() => {
//         console.log("Data received");
//         callback();
//     }, 2000);
// }

// getData(function () {
//     console.log("Processing data");
// })

//-------------Callback in Event Listener-------------

// The function passed to addEventListener is also a callback.


// let btn = document.getElementById("btn");

// btn.addEventListener("click", function () {
//     console.log("Button clicked");
// });
