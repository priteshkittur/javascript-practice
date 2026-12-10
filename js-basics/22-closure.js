// Closures: A closure gives a function access to its outer scope

function init(){
    let name = 'Mozilla'; // name is a local variable created by init
    function displayName() {
        console.log(name);
    }
    displayName();
}
init(); // O/P: Morzilla

// console.log(name); // O/P: ReferenceError: name is not defined
// should this line(12) have access to name variable? No, because name is 
// out of its scope.

// once the function is executed, the scope of the function gets garbage collected

function makeFunc(){
    const name = "Mozilla";
    function displayName(){
        console.log(name);
    }
    return displayName;
}
const myFunc = makeFunc();
myFunc(); // O/P: Morzilla

/*
Q: As we return displayName(inner function) then do we have acccess to full myFunc or
only line numbers 20-22? 
ans: only line 3-5
*/

// Problem is the function should not have access to its outer scope contents or variables

/*
    makeFunc() -> executed
    then it returns a function which 'myFunc' holds
    then myFunc() gets deleted after execution
    then returned functio holds displayName()
*/

/*Closures are created everytime a function is created and its work is,
to bring whatever reference function has to bring the reference to function for
successful execution
*/

// Its called closure because its in closed ecosystem

function startCompany(){
    function ca(name){
        return `Name of the company is ${name}`;
    }
    return ca;
}

const getMeAcompany = startCompany();
console.log(getMeAcompany("Zomato")); // O/P: Name of the company is Zomato

/*In JS double bracket things are private space of language abd we do not access it.
Eg: name is [[SCOPE]] of displayName function and it is not accessible outside the 
function. And to change [[SCOPE]] we need symbols
*/

function eternal(guest){
    const guestName = guest;
    let count = 0;
    function zomato(){
        console.log(`Hi ${guestName}, from Zomato`);
    }
    function blinkit(){
        if(count == 1) return;
        console.log(`Hi ${guestName}, from Blinkit`);
        count++;
    }

    // zomato();
    // blinkit();
    // This is not done in real world so,
    return {
        zomato,
        blinkit,
    };
}

const hitesh = eternal("Hitesh");
const piyush = eternal("Piyush");
hitesh.blinkit(); // Hi Hitesh, from Blinkit
hitesh.blinkit();
hitesh.blinkit();

// It is controlling how many times can we call function JUST LIKE UseMemo hook in React

// UseMemo hook in react holds the function in reference if nothing is changed
// in function for optimization.

// Agar function change hi nhi ho rha usko database run mat kro 

const cups = ["green", "blue", "red"];
cups.map // map has its own memory so it doesn't go to "green" again
console.log(typeof Map); // O/P: function

// [[SCOPE]] is also a function or CLOVE (contextualised local visual embeddings)

