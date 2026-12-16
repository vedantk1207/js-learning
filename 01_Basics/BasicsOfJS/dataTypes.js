"use strict"; // treat all JS code as newer version

// alert( 3 + 3) // we are using nodejs, not browser

console.log(3 
    +
     3) // code readability should be high

console.log("Vedant")


let name = "Vedant"
let age = 19
let isLoggedIn = false
let state;


let datatypes = {
number: "2^53",
bigint: "bigint",
string: '""',
boolean: "true/false",
null: "standalone value",
undefined: "nothing",
symbol: "unique",
object: "object"
}
console.log(typeof undefined); // undefined
console.log(typeof null); // object

console.table(Object.entries(datatypes).map(([datatype, values]) => ({datatype, values}))) //help taken from gemini then improved upon with my own trial and error