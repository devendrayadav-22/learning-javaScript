//-------------API-------------

// API stands for Application Programming Interface.
// A web API allows applications to communicate with each other over a network.

//-------------HTTP Request-------------

// A request is sent by the client to the server to retrieve, create, update or delete data.

//-------------HTTP Response-------------

// A response is returned by the server to the client.

// It can contain:
// Status code
// Headers
// Response body (data)

//-------------HTTP Methods-------------

// GET    - Retrieve data.
// POST   - Submit data, often to create a resource.
// PUT    - Replace a resource.
// PATCH  - Partially update a resource.
// DELETE - Delete a resource.

//-------------HTTP Status Codes-------------

// 200 - OK
// 201 - Created
// 400 - Bad Request
// 401 - Unauthorized
// 403 - Forbidden
// 404 - Not Found
// 500 - Internal Server Error

//-------------JSON-------------

// JSON stands for JavaScript Object Notation.

// JSON is a text-based format used to exchange data.

// JSON.stringify() converts a JS value into JSON text.
// JSON.parse() converts JSON text into a JS value.

const user = {
    username: "Devendra",
    age: 20
};

const jsonData = JSON.stringify(user);
console.log(jsonData);

const objectData = JSON.parse(jsonData);
console.log(objectData);
