class User{
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`Username: ${this.username}`);
    }

    static createId(){
        return `1234`
    }
}

const vedant = new User("vedant");
console.log(vedant.createId());

class Teacher extends User{
    constructor(username, email){
        super(username)
        this.email = email
    }
}

const sir = new Teacher("sir","sir@teacher.com");
console.log(sir.createId());