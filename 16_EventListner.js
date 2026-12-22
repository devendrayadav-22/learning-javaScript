//-------------Events in JavaScript-------------

// An event is an action that happens in the browser.

// Examples:
// Clicking a button
// Moving the mouse
// Pressing a keyboard key
// Typing in an input field
// Submitting a form

//-------------addEventListener-------------

// addEventListener() listens for a specific event and executes a function when that event occurs.

// Syntax:
// element.addEventListener("event", function);

//-------------click event-------------

// Executes a function when an element is clicked.

// let btn = document.getElementById("btn");
// btn.addEventListener("click", function () {
//     console.log("Button clicked");
    
// })

//-------------dblclick event-------------

// Executes when an element is double-clicked.

// let btn = document.getElementById("btn");

// btn.addEventListener("dblclick", function () {
//     console.log("Double clicked");
    
// });

//-------------mouseenter event-------------

// Executes when the mouse enters an element.

// let heading = document.querySelector(".heading");
// console.log(heading);

// heading.addEventListener("mouseenter", function () {
//     heading.style.color = "red";
// });

//-------------mouseleave event-------------

// Executes when the mouse leaves an element.


// let headingg = document.querySelector(".heading");

// headingg.addEventListener("mouseleave", function () {
//     heading.style.color = "black";
// });


//-------------mousemove event-------------

// Executes whenever the mouse moves inside an element.


// let heading = document.querySelector(".heading");

// heading.addEventListener("mousemove", function () {
//     console.log("Mouse moving");
// });



//-------------keydown event-------------

// Executes when a keyboard key is pressed.
// Can execute repeatedly while the key is held down.


// document.addEventListener("keydown", function (event) {
//     console.log(event.key);
// });


//-------------keyup event-------------

// Executes when a pressed keyboard key is released.


// document.addEventListener("keyup", function (event) {
//     console.log(event.key);
// });

//-------------input event-------------

// Executes whenever the user changes the input value.

// let input = document.getElementById("username");
// input.addEventListener("input", function () {
//     console.log(input.value);
    
// })

//-------------change event-------------

// Executes when a value change is committed.
// For text inputs, usually when the input loses focus.

// let input = document.getElementById("username");

// input.addEventListener("change", function () {
//     console.log(input.value);
// });

//-------------focus event-------------

// Executes when an element receives focus.


// let input = document.getElementById("username");

// input.addEventListener("focus", function () {
//     input.style.backgroundColor = "yellow";
// });


//-------------blur event-------------

// Executes when an element loses focus.

// let input = document.getElementById("username");

// input.addEventListener("blur", function () {
//     input.style.backgroundColor = "white";
// });

//-------------submit event-------------

// Executes when a form is submitted.

// preventDefault() prevents the default browser action,

// let form = document.getElementById("myForm");

// form.addEventListener("submit", function (event) {
//     event.preventDefault();
//     console.log("Form submitted");
// });


//-------------Event Object-------------

// let btn = document.getElementById("btn");

// btn.addEventListener("click", function (event) {
//     console.log(event);
// });

//-------------event.target-------------

// Returns the element on which the event originated.


// let btn = document.getElementById("btn");

// btn.addEventListener("click", function (event) {
//     console.log(event.target);
// });

//-------------event.currentTarget-------------

// Returns the element to which the listener is attached.

// let btn = document.getElementById("btn");

// btn.addEventListener("click", function (event) {
//     console.log(event.currentTarget);
// });

//-------------event.type-------------

// Returns the type of event.

// let btn = document.getElementById("btn");

// btn.addEventListener("click", function (event) {
//     console.log(event.type);
// });

//-------------event.key-------------

// Returns the value of the pressed keyboard key.

// document.addEventListener("keydown", function (event) {
//     console.log(event.key);
// });

//-------------Mouse coordinates-------------

// clientX and clientY return mouse coordinates
// relative to the browser viewport.

// document.addEventListener("click", function (event) {
//     console.log(event.clientX);
//     console.log(event.clientY);
// });


//-------------removeEventListener-------------

// Removes a previously attached event listener.

// We must pass the same event type and function reference.
// The capture setting must also match.


// let btn = document.getElementById("btn");

// function greeting() {
//     console.log("Hello JavaScript");
// }

// btn.addEventListener("click", greeting);

// btn.removeEventListener("click", greeting);

//If you think you may be needed to remove any event then store in variable


//-------------once option-------------

// Executes the event listener only once.
// Automatically removes the listener after execution.


// let btn = document.getElementById("btn");

// btn.addEventListener("click", function () {
//     console.log("Executed only once");
// }, { once: true });


//-------------Changing text on click-------------

// let btn = document.getElementById("btn");
// let heading = document.querySelector(".heading");

// btn.addEventListener("click", function () {
//     heading.innerText = "Hello JavaScript";
// });

//-------------Changing CSS on click-------------


// let btn = document.getElementById("btn");
// let heading = document.querySelector(".heading");

// btn.addEventListener("click", function () {
//     heading.style.color = "red";
// });


//-------------Creating elements on click-------------


// let btn = document.getElementById("btn");
// let container = document.getElementById("container");

// btn.addEventListener("click", function () {
//     let paragraph = document.createElement("p");

//     paragraph.innerText = "New Paragraph";

//     container.appendChild(paragraph);
// });

//-------------Removing elements on click-------------


// let btn = document.getElementById("btn");
// let heading = document.querySelector(".heading");

// btn.addEventListener("click", function () {
//     heading.remove();
// });


//-------------Toggling CSS class on click-------------


// let btn = document.getElementById("btn");
// let heading = document.querySelector(".heading");

// btn.addEventListener("click", function () {
//     heading.classList.toggle("active");
// });
