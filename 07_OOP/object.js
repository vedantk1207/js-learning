function multiplyBy5(num){
    this.num=num
    return num*5;
}

multiplyBy5.power = 2;
console.log(multiplyBy5(5));
console.log(multiplyBy5.power);
console.log(multiplyBy5.prototype);

function createUser(username, score){
    this.username = username
    this.score = score
}

createUser.prototype.increment = function(){
    this.score++;
}

createUser.prototype.printMe = function(){
    console.log(`price is ${this.score}`); 
}

const vedant = new createUser("Vedant", 25)
const kapadia = new createUser("Kapadia",30)

vedant.printMe()