//Immediately Invoked Function Expressions (shortened to IIFE) get invoked as soon as they are declared

(function chai(){
    // named IIFE
    console.log(`DB CONNECTED`);
})();

( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);
} )('vedant')