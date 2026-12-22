// DOM represents an HTML document as a tree of objects.
// Using DOM, JavaScript can access and manipulate HTML elements.

//-------------getElementById-------------

// Accesses an element using its unique id.
// Returns a single element or null if not found.

/*
let heading = document.getElementById("heading");
console.log(heading);
*/

//-------------getElementsByClassName-------------

// Accesses all elements having the specified class name.
// Returns a live HTMLCollection.
// We can access individual elements using their index.

// let items = document.getElementsByClassName("item");
// console.log(items);
// console.log(items[0]);

//Accessing Elements--
//Return HTMLCollection,HTMLCollection does not directly support forEach().Convert it into an array using Array.from().
// Array.from(items).forEach(function (item) {
//     console.log(item);
// });

//-------------getElementsByTagName-------------

// Accesses all elements having the specified tag name.
// Returns a live HTMLCollection.

/*
let paragraphs = document.getElementsByTagName("p");
console.log(paragraphs);
console.log(paragraphs[0]);
*/

//-------------querySelector-------------

// Accesses the first element matching a CSS selector.
// Returns a single element or null.

/*
let heading = document.querySelector("#heading");
let item = document.querySelector(".item");
let paragraph = document.querySelector("p");

console.log(heading);
console.log(item);
console.log(paragraph);
*/

//-------------querySelectorAll-------------

// Accesses all elements matching a CSS selector.
// Returns a static NodeList.

/*
let items = document.querySelectorAll(".item");
console.log(items);
console.log(items[0]);
*/

// We can use forEach() with a NodeList.

/*
let items = document.querySelectorAll(".item");

items.forEach(function (item) {
    console.log(item);
});
*/

//-------------innerText-------------

// Gets or changes the rendered text of an element.
// Generally ignores hidden text when reading.

/*
let heading = document.getElementById("heading");

console.log(heading.innerText);
heading.innerText = "Hello JavaScript";
*/

//-------------textContent-------------

// Gets or changes the text content of an element.
// Includes hidden text when reading.
// Does not interpret HTML tags.

/*
let heading = document.getElementById("heading");

console.log(heading.textContent);
heading.textContent = "Learning DOM";
*/

//-------------innerHTML-------------

// Gets or changes the HTML content inside an element.
// It interprets HTML tags.

/*
let container = document.getElementById("container");

console.log(container.innerHTML);
container.innerHTML = "<h2>Hello JavaScript</h2>";
*/

// Avoid inserting untrusted user input using innerHTML. Use textContent for plain text.

//-------------outerHTML-------------

// Gets the HTML of the element, including the element itself.
// Setting outerHTML replaces the entire element.

/*
let heading = document.getElementById("heading");

console.log(heading.outerHTML);
heading.outerHTML = "<h2>New Heading</h2>";
*/

//-------------value-------------

// Used to access or change the current value of form elements such as input and textarea.


// let input = document.querySelector("input");

// console.log(input.value);
// input.value = "Devendra";
// console.log(input.value);


//-------------Changing CSS using style-------------

// The style property is used to access and modify inline CSS styles of an element.

//CSS properties containing hyphens use camelCase in JS.

/*
let heading = document.getElementById("heading");

heading.style.color = "red";
heading.style.backgroundColor = "black";
heading.style.fontSize = "30px";
heading.style.padding = "10px";
heading.style.borderRadius = "10px";

*/

//-------------Accessing CSS styles-------------

// element.style returns inline styles only. getComputedStyle() returns the resolved CSS styles.

/*
let heading = document.getElementById("heading");

console.log(heading.style.color);
console.log(getComputedStyle(heading).color);
*/


//-------------Hiding an element-------------

/*
let heading = document.getElementById("heading");

heading.style.display = "none";
*/


//-------------Restoring an element's display -------------

// Removes the inline display style.

/*
heading.style.display = "";
*/



// 4. Accessing and Modifying Attributes

//-------------getAttribute-------------

// Returns the value of a specified HTML attribute.
// Returns null if the attribute does not exist.

/*
let image = document.querySelector("img");

console.log(image.getAttribute("src"));
console.log(image.getAttribute("alt"));
*/


//-------------setAttribute-------------

// Adds a new attribute or updates an existing attribute.

/*
let image = document.querySelector("img");

image.setAttribute("src", "photo.jpg");
image.setAttribute("alt", "My Photo");
*/


//-------------removeAttribute-------------

// Removes the specified attribute from an element.

/*
let image = document.querySelector("img");

image.removeAttribute("alt");
*/


//-------------hasAttribute-------------

// Checks whether an attribute exists.
// Returns true or false.

/*
let image = document.querySelector("img");

console.log(image.hasAttribute("src"));
*/


//-------------Accessing attributes using properties-------------

// Some HTML attributes can also be accessed using their corresponding DOM properties.

/*
let link = document.querySelector("a");

console.log(link.href);
link.href = "https://google.com";
*/

//-------------className-------------

// Gets or changes the entire class attribute.
// Setting className replaces all existing classes.

/*
let heading = document.getElementById("heading");

console.log(heading.className);
heading.className = "active";
*/


//-------------classList-------------

// Used to access and manipulate individual CSS classes without replacing all existing classes.

/*
let heading = document.getElementById("heading");

console.log(heading.classList);
*/


//-------------classList.add-------------

// Adds one or more CSS classes.

/*
heading.classList.add("active");
heading.classList.add("bold", "highlight");
*/


//-------------classList.remove-------------

// Removes one or more CSS classes.

/*
heading.classList.remove("active");
*/


//-------------classList.toggle-------------

// Adds the class if it does not exist.
// Removes the class if it already exists.

/*
heading.classList.toggle("active");
*/


//-------------classList.contains-------------

// Checks whether a class exists.
// Returns true or false.

/*
console.log(heading.classList.contains("active"));
*/


//-------------classList.replace-------------

// Replaces an existing class with another class.

/*
heading.classList.replace("active", "inactive");
*/

//-------------createElement-------------

// Creates a new HTML element. The element is not automatically added to the webpage.

/*
let newElement = document.createElement("h2");

newElement.innerText = "Hello JavaScript";
console.log(newElement);
*/


//-------------appendChild-------------

// Adds a node as the last child of a parent element.
// Accepts only one node at a time.

/*
let container = document.getElementById("container");
let heading = document.createElement("h2");

heading.innerText = "New Heading";

container.appendChild(heading);
*/


//-------------append-------------

// Adds content at the end of an element.
// Accepts multiple nodes and strings.

/*
let container = document.getElementById("container");
let paragraph = document.createElement("p");

paragraph.innerText = "New Paragraph";

container.append(paragraph, "Hello World");
*/


//-------------prepend-------------

// Adds content at the beginning of an element.

/*
let container = document.getElementById("container");
let heading = document.createElement("h2");

heading.innerText = "First Heading";

container.prepend(heading);
*/


//-------------before-------------

// Adds content immediately before the selected element.
// Adds it outside the selected element.

/*
let container = document.getElementById("container");
let paragraph = document.createElement("p");

paragraph.innerText = "Before Container";

container.before(paragraph);
*/


//-------------after-------------

// Adds content immediately after the selected element.
// Adds it outside the selected element.

/*
let container = document.getElementById("container");
let paragraph = document.createElement("p");

paragraph.innerText = "After Container";

container.after(paragraph);
*/


//-------------remove-------------

// Removes the selected element directly from the DOM.

/*
let heading = document.getElementById("heading");

heading.remove();
*/


//-------------removeChild-------------

// Removes a specified child node from its parent.
// The node must be a direct child of the parent.

/*
let list = document.querySelector("ul");
let item = document.querySelector(".item");

list.removeChild(item);
*/


//-------------Removing all child elements-------------

// Removes all content inside the selected element.
// The parent element itself remains in the DOM.

/*
let container = document.getElementById("container");

container.innerHTML = "";
*/


//-------------replaceChildren-------------

// Replaces all existing child nodes with new content.
// Without arguments, it removes all child nodes.

/*
let container = document.getElementById("container");

container.replaceChildren();
*/



//-------------replaceWith-------------

// Replaces the selected element with a new element or text.

/*
let oldHeading = document.getElementById("heading");
let newHeading = document.createElement("h2");

newHeading.innerText = "Updated Heading";

oldHeading.replaceWith(newHeading);
*/


//-------------replaceChild-------------

// Replaces an existing child node with a new node.
// Syntax: parent.replaceChild(newChild, oldChild)

/*
let list = document.querySelector("ul");
let oldItem = document.querySelector(".item");
let newItem = document.createElement("li");

newItem.innerText = "React JS";

list.replaceChild(newItem, oldItem);
*/


//-------------cloneNode-------------

// Creates a copy of an existing node.

// cloneNode(true) copies the node and its descendants.
// cloneNode(false) copies only the node itself.

// The cloned node is not automatically added to the DOM.

/*
let list = document.querySelector("ul");

let copy = list.cloneNode(true);

document.body.appendChild(copy);
*/