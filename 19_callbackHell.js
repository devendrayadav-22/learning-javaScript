// Callback Hell occurs when multiple callbacks are nested inside each other, making code difficult to read, maintain and debug.
// It is also known as the Pyramid of Doom.

// function getData(dataId, nextData) {
//     setTimeout(() => {
//         console.log("Data", dataId);
//         if (nextData) {
//             nextData();
//         }
//     }, 1000);
// }

// getData(1, function () {
//     getData(2, function () {
//         getData(3, function () {
//             getData(4, function () {
//                console.log("All data received");
               
//            })
//        })
//     })
// })
// Promises and async/await help us avoid deeply nested callbacks.

//-----------same using arrow functions-----

// getData(1, () => {
//     getData(2, () => {
//         getData(3, () => {
//             getData(4, () => {
//                 console.log("All data received");
                
//             });
//         });
//     });
// });

<svg viewBox="0 0 320 44" width="100%" height="44px" xmlns="http://www.w3.org/2000/svg"><path d="M160 0 V16 H80 V38 M160 16 H240 V38" stroke="currentColor" stroke-width="1.5" fill="none" /><path d="M75 32 L80 39 L85 32 M235 32 L240 39 L245 32" stroke="currentColor" stroke-width="1.5" fill="none" /></svg>