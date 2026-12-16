const accountId = 144553
let accountEmail = "hitesh@google.com"
var accountPassword = "12345"
accountCity = "Jaipur" //you can declare a variable like this but it will be used in global scope
let accountState; // undefined as nothing assigned

// accountId = 2 // not allowed as it is const so no modifications


accountEmail = "vk@example.com"
accountPassword = "21212121"
accountCity = "Vadodara"

console.log(accountId);

/* Prefer not to use var because of issue in block scope and functional scope */


console.table([accountId, accountEmail, accountPassword, accountCity, accountState])