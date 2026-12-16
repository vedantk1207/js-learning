//as of es6

class User{
    constructor(uname, email, pword){
        this.uname = uname;
        this.email = email;
        this.pword = pword;
    }
    encryptPword(){
        return `${this.pword}abc`
    }
    changeUsername(){
        return `${this.uname.toUpperCase()}`
    }
}

const vk = new User("vk", "chaigpt@mail.com", "1234")

console.log(vk.encryptPword());
console.log(vk.changeUsername());

//-------------------------- behind the scenes --------------------------
function User(uname, email, pword){
        this.uname = uname;
        this.email = email;
        this.pword = pword;
}
User.prototype.encryptPword=function(){
    return `${this.pword}abc`
}
User.prototype.changeUsername=function(){
    return `${this.uname.toUpperCase()}`
}

const tea = new User("tea", "tea@gmail.com", 123)

console.log(tea.changeUsername());
console.log(tea.encryptPword());