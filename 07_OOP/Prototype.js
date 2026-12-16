let myName = "vedant"

console.log(myName.length)

let myHeros = ["thor", "spiderman"]

let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`Spidy Power: {$this.spiderman}`);
    }
}

Array.prototype.heyVk= function(){
    console.log(`Vk says hello`);
}

Object.prototype.vk = function(){
    console.log(`Vk is present in all objects`)
}
// heroPower.vk();
// myHeros.vk();
// heroPower.heyVk()

//-------------inheritance-----------------

//prototypal inheritance
const User = {
    name: "Vedant",
    email: "v@example.com"
}
const teacher = {
    makeVideo: true
}

const teachSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS Assignment',
    fullTime: true,
    __proto__: teachSupport
}

teacher.__proto__ = User 

//modern syntax of this
Object.setPrototypeOf(teachSupport, teacher)

let newUsername = "Vedant   "
String.prototype.trueLength = function(){
    console.log(`${this}`);
    
    console.log(`True length is: ${this.trim().length}`);
}

newUsername.trueLength()
"vedant".trueLength()
"starbucks frappuccino".trueLength()