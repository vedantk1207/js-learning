const desc = Object.getOwnPropertyDescriptor(Math, "PI");

//console.log(desc);
//console.log(Math.PI);

const obj = {
    name: 'something',
    price: 250,
    isAvailable: true
}

console.log(Object.getOwnPropertyDescriptor(obj, "name"));

// Object.defineProperty(obj, 'name',{
//     writable: false,
//     enumerable: false
// })

// console.log(Object.getOwnPropertyDescriptor(obj, "name"));

for (let [key, value] of Object. entries(obj) ) {
    if (typeof value !== 'function') {

        console.log(`${key}:${value}`);
    }
}