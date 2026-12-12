// To understand setTimeout() we should know queues and
// To understand closures we should know about memory behavior of JavaScript.

// function add(a, b){
//     return a + b;
// }
// add(3, 4); // 7

// What about 10M add(3, 4) calls? How do we solve this problem because 10M calls
// can exhaust CPU and CPU is a shared resource by provider like Hostinger/AWS

// Lets make a variable cache,

const cache = {};
const sqCache = {};

function add(a, b){
    const key = `${a}, ${b}`;
    if(cache[key]){
        return cache[key];
    }
    const result = a + b;
    cache[key] = result;
    return result;
}

add (3, 4); // 7

// Now this code is more efficient because of cache
// Now even if 10M people run code, cpu doesn't spike and even memory is not spiked either

function square(n){
    if (n in sqCache) {
        return sqCache[n];
    }

    const result = n * n;
    sqCache[n] = result;

    return result;
}

// Instead of declaring multiple cache variables, we can better make it tiffins of functions

function createOptimisedVersion(fn){
    const cache = {};
    // tiffin
    return function(...args){
        const key = JSON.stringify(args);
        if(cache[key]){
            return cache[key];
        }
        const result = fn(...args);
        cache[key] = result;
        return result;
    };
}

const optimisedAdd = createOptimisedVersion(add);
optimisedAdd(3, 4); // 7

const optimisedSquare = createOptimisedVersion(square);
optimisedSquare(5); // 25

console.time('Start Code');
square(50); // 2500
console.timeEnd('Start Code');

console.time('Start Code');
square(50); // 2500
console.timeEnd('Start Code');

// Practical example of closure is cache

/* 
In this case we saved CPU but used memory for cache
-> In CS, everything has a tradeoff, so 1. we traded memory to save CPU,

2. If we know repeat requests are coming, we are not really using memory that many times, 
in cache its only saved once and memory is cheap and CPU is expensive.

*/

/*
In our systems where GPUs are also present, but when we go to a server from AWS there even-odd 
function can crash if lot of request hit. (Because on AWS server there are shared resources
not our personal machines) 
*/

