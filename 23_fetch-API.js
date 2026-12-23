//-------------Fetch API-------------

// fetch() is used to make HTTP requests.
// It returns a Promise that fulfills with a Response object.
// By default, fetch() makes a GET request.
// response.json() reads and parses the response body as JSON and also returns a Promise.

/*
async function getMyDetails() {
    
    try {
        const response = await fetch(
            "https://api.github.com/users/devendrayadav-22"
        );

        // Check whether the HTTP request was successful.
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        console.log(data);
        console.log(data.login);
        console.log(data.followers);

    } catch (error) {
        console.log("ERROR:", error);
    }
}

getMyDetails();
*/

//-------------Fetch API using .then()-------------

etch("https://api.github.com/users/devendrayadav-22")
    .then(function (response) {
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        return response.json();
    }).then(function (data) {
        console.log(data);
    }).catch(function (error) {
        console.log("ERROR: ", error);
        
    })

    //-------------Important about Fetch API-------------

// fetch() does not automatically reject the Promisefor HTTP errors like 404 or 500.

// Therefore, we should check response.ok.

// fetch() can reject for network failures, CORS failures or aborted requests.

//-------------POST Request using Fetch API-------------

/*
async function createPost() {

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    title: "Learning JavaScript",
                    body: "Learning Fetch API",
                    userId: 1
                })
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.log(error);
    }
}

createPost();
*/

// JSONPlaceholder is a testing API.
// It simulates creating data without permanently saving it.