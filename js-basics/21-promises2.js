console.log("Shanaya");

Promise.resolve("resolved value").then((v) => {
    console.log("Microtask: ", v);
});

console.log("Aviksha"); 

/* Output:
Shanaya
Aviksha
Microtask:  resolved value
*/

// why so?

/* Code Execution Priority order in JS:
    Highest Priority: Synchronous code like console.log() statements
    Medium Priority: Microtasks like Promise callbacks
    lowest Priority: Macrotasks like setTimeout() callbacks (Timers, I/O, etc.)
*/

function boilWater(ms) {
    return new Promise((res, rej) => {
        console.log("Krte h ji boil water");
        if(typeof ms !== "number" || ms < 0) {
            rej(new Error ("ms must be in number and greater than 0"));
        }
        setTimeout(() => {
            res("Water Boiled");
        }, ms);
    });
}

boilWater(2000)
    .then((msg) => console.log("Resolved: ", msg));
    //.catch((err) => console.log("Rejected: ", err.message));

/*Output: 
Krte h ji boil water
Resolved:  Water Boiled
*/

async function boil() {
    const boiling = await boilwater;
    console.log(boiling);
}

function grindLeaves () {
    return Promise.resolve("leaves grounded");
}
function steepTea(time) {
    return new Promise((res) => {
        setTimeout(() => res("Steeped Tea"), time);
    });
}

function addSugar(spoons){
    return `Added ${spoons} sugar`;
}
grindLeaves()
    .then((val));

