//-------------async keyword-------------

// The async keyword is used to declare an async function.
// An async function always returns a Promise.

// async function greeting() {
//     return "Hello JavaScript";
// }

// greeting().then(function (message) {
//     console.log(message);
// });

//-------------await keyword-------------

// await waits for a Promise to settle.

// It pauses the execution of the surrounding async
// function, not the entire JavaScript program.

// await is generally used inside async functions.
// It can also be used at the top level of ES modules.

//-------------Consuming Promise using async/await------------

/*
const promise = new Promise(function (resolve, reject) {
    setTimeout(() => {
        let error = false;
        if (!error) {
            resolve({
                username: "Dev",
                password : "123"
            })
        } else {
            reject("ERROR: Error occurred")
        }
    }, 1000);
})

async function consumePromise() {
    try {
        const response = await promise;
        console.log(response);
    } catch (error) {
        console.log(error);
    } finally {
        console.log("Promise processing completed");
        
    }
}
consumePromise();
*/

//-------------try, catch and finally-------------

// try     - Contains code that may throw an error.
// catch   - Handles the error.
// finally - Executes after try/catch, regardless of errors.

//-------------Avoiding Callback Hell using async/await-------------

function getData(dataId) {
    return new Promise(function (resolve) {
        setTimeout(() => {
            console.log("Data", dataId);
            resolve();
        }, 1000);
    })
}
async function getAllData() {
    await getData(1);
    await getData(2);
    await getData(3);
    console.log("All data received");
    
}
getAllData();