// Even though JS is single threaded, it has outsourcing

// All work it wants to do, it does and the work that can be outsourced, it outsources.
// Even throgh it works on a single thread

// in JS: outsourcing -> queue (It executes and returns to event loop)
//        abhinav -> call stack (execute whatever comes)

// Event Loop (Manager) looks after what goes next in callstack

// 3 States of promises: 1. Pending, 2. Fulfilled, 3. Rejected

// const promise = new Promise ();
// console.log(promise); // Error: Promise resolver is not a function

const promise1 = new Promise(() => {});
console.log(promise1); // Promise { <pending> }

const promise2 = new Promise((res, rej) => {
    setTimeout(() => {
        res("ChaiCode");
    }, 2000)
});

console.log(promise2); // Promise { <pending> }
// Because this console.log already runs and it does not update that promise is fulfilled, it will 
// still show pending... so put timeout for console.log also to see the updated value of promise2 


setTimeout(() => {
    console.log(promise2); // Promise { 'ChaiCode' }
}, 3000);
// This works because the promise2 is fulfilled after 2 seconds, and we are logging it after 3 
// seconds, so it will show the fulfilled value.

// Writing setTimeout everywhere doesn't look good in codebase

promise2.then((value) => {
    console.log (value); // ChaiCode
});

// Whatever value promise2 gives it is inserted in promise2.then((value) => {...});

// Instead of value we can also write anything like data

const myFunction = (data) => {
    console.log(data);
}
// this reference we can pass to promise.then() instead of writing an anonymous function
promise2.then(console.log); // ChaiCode

// .then passes reference console.log so it prints "ChaiCode"
// This is nothing but,
promise2.then((data) => {console.log(data)}); // ChaiCode
// For short we write as line no. 50

const promise4 = new Promise ((res), (rej) => {
    setTimeout(() => {
        rej(new Error("ChaiCode"));
    }, 2000)
});
promise4.then((data) => {
    console.log(data);
});

// .then handles errors also (resolve and error all are handles by .then)

promise4.then(
    (data) => console.log(data),
    (error) => console.log(error),
);
// this is clumsy so we do,

promise4.then((data) => console.log(data)).catch((error) => console.log(error));

promise4.then((data) => console.log(data)); // ChaiCode
promise4.then(console.log); // undefined 
promise4.catch((error) => console.log(error)); // Error: ChaiCode
// why undefined in 2nd line? because there is no error so nothing is passed

promise4
    .then((data) => {
        newData = data.toUpperCase();
        return newData;
    })
    .then((data) => {
        return data + ".com";
    })
    .then(console.log); // CHAICODE.com
    // .catch((error) => {
    //     console.log(error);
    //     return "Chai"
    // })
    // .then(console.log); // Chai

// catch also returns value, so we can use it in next .then() block

// fetch's one of the work is to give us a reference. It returns a promise.

// 'fetch()' creates a object like,
// object = {
//     state = pending | res | rej,
//     thenArray[fn]   // fn can be multiple functions, so it is an array of functions
//     catchArray[fn]
// }
// primary job of thenArray is whatever data it gets it passes to function (fn)
// Data holds the object created by fetch()
// fetch also does network call by contacting OS and it is asynchronous, so it returns a promise.

// fetch() is not a part of JS only promises is part of JS. because browser/JS cannot do web/ 
// network calls
/*
JS is not so powerful to make a web call so it is outsourced using APIs

after fetch does a network call to chaicode and chaicode sends data

This data is passed to thenArray and then promises state also changes from pending to resolved/
rejected depends

The data is then passed to function based on that we go for resolve if successful or catch if 
failed

thenArray is called as then/successArray/resolveArray and catchArray is also called as 
failedArray/rejectArray

we mostly do not change thenArray/ catchArray (Meta programming is not done here mostly)
*/
// const turant = promise4.resolve("Turant");
// console.log(turant); // Error: promise4.resolve is not a function
// // Instant promise resolve

/* 
Promise.all -> creates a promise that is resolved with an array of results when all 
provided promises resolve or rejected when even one promise gets rejected

all promises resolved -> array of results
even one promise rejected -> all rejected and returns the error of first rejected promise
*/

promise4.then((value) =>{
    console.log(value); //ChaiCode
});

/* Inside .then() we get callback. Whichever value is given by resolve, that value is 
passed to function as it is.

instead of value we can also write anything like data, result, etc. It is just a  
reference name
*/

// Multiple Promises set:
const anyPromise = Promise.any([
    promise.resolve("Chai"),
    promise.resolve ("Code"),
]);

allPromise.then(console.log); // Chai (If any promise gets resolved, it shows output)

const allPromise = Promise.all([
    promise.resolve("Chai"),
    promise.resolve ("Code"),
]);

anyPromise.then(console.log); // [ 'Chai', 'Code' ] (If all promises gets resolved, it 
// shows output)

const settlePromise = Promise.allSettled([
    promise.resolve("Chai"),
    promise.resolve ("Code"),
    promise.reject("Error"),
]); // It will show all the promises status (fulfilled or rejected) and their values

settlePromise.then(console.log); /* 
[ { status: 'fulfilled', value: 'Chai' }, 
  { status: 'fulfilled', value: 'Code' }, 
  { status: 'rejected', reason: 'Error' } ] */

/* Business Logic: Data aaya toh .then() se resolve ki value dena nahi toh
.catch() se error

Limit of .then() is -> 45000 & it fails at 45000+1st promise  
*/

const hpromise = new Promise((res, rej) =>{
    setTimeout(() => {
        res("Masterji")
    }, 3000);
});

function nice() {
    const result = hpromise;
    console.log(result) // Promise { <pending> }\
}
nice(); // Promise { <pending> } because it is asynchronous and it will take 3 seconds to 
// resolve

// To get value from hpromise we use await and to use it we convert nice to async fn

async function nice() {
    const result = await hpromise;
    console.log(result) // Masterji
}

const newResult = hpromise;
console.log(newResult) // Promise { <pending> } because it is asynchronous and it will take 3 seconds to

// SO we change to

const newResult2 = await hpromise;
console.log(newResult) // Masterji

// now we can use await globally
// But we cannot use await So,
async function nice() {
    try {
        const result = await hpromise;
        console.log(result); // Masterji
    }
    catch(error){
        console.log("Error aa gya ji: ",error);
    }
}

