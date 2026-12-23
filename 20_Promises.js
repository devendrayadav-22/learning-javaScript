// A Promise is an object representing the eventual completion or failure of an operation.

// A Promise has three states:
// 1. Pending   - Waiting for the result.
// 2. Fulfilled - Operation completed successfully.
// 3. Rejected  - Operation failed.

// resolve() is used to resolve a promise.
// reject() is used to reject a promise.

// .then() handles fulfillment.
// .catch() handles rejection.
// .finally() executes after the promise settles.

//-------------Creating and consuming a Promise-------------

const promiseOne = new Promise(function (resolve, reject) {
   // Perform an asynchronous task.
    // Example: Database calls, network requests, etc.
    setTimeout(function() {
        console.log('Async task is complete');
        resolve()
    }, 1000);
});
promiseOne.then(function () {
    console.log("Promise consumed");
});

//-------------Promise without storing in a variable-------------
new Promise(function (resolve, reject) {
    setTimeout(() => {
        console.log("Async Task 2");
    }, 1000);
}).then(function () {
    console.log("Async 2 resolved");
    
})

//-------------Passing data using resolve-------------
// We can pass data through resolve().
// The resolved data is received by the .then() callback.

const promiseThree = new Promise(function (resolve, reject) {
    setTimeout(() => {
        resolve({username: "dev", email : "dev@example.com"})
    }, 1000);
})
promiseThree.then(function (user) {
    console.log(user);
});

//-------------Promise Chaining-------------

// Every .then() returns a new Promise.
// A value returned from one .then() is passed to the next .then() in the chain.
// .catch() handles errors in the preceding promise chain.
// .finally() executes regardless of whether the promise is fulfilled or rejected.

const promiseFour = new Promise(function (resolve, reject) {
    setTimeout(() => {
        let error = false;
        if (!error) {
            resolve({username : "Devra", passward : "1234"})
        } else {
            reject("ERROR: Something went wrong.")
        }
    }, 1000);
});
promiseFour.then((user)=> {
    console.log(user);
    return user.username;
    //for print username we again use then
}).then((username) => {
    console.log(username);
}).catch((error)=>{
    console.log(error);
}).finally(() => {
    console.log("The promise is either resolve and rejected");
})
// Set error = true to execute the catch block.
// Set error = false to execute the then blocks.

//-------------Avoiding Callback Hell using Promises-------------

function getData(dataId) {
    return new Promise(function (resolve) {
        setTimeout(() => {
            console.log("Data", dataId);
            resolve();
        }, 1000);
    });
}

getData(1)
    .then(function () {
        return getData(2)
    }).then(function () {
        return getData(2);
    }).then(function () {
        console.log("All data received");
    });





