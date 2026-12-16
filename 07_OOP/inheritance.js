class User{
    constructor(uname){
        this.uname = uname;
    }

    logMe(){
        console.log(`USERNAME is ${this.uname}`);
    }
}

class Teacher extends User{
    constructor(uname, email, pword){
        super(uname)
        this.email = email
        this.pword = pword
    }

    addCourse(){
        console.log(`A new course was added by ${this.uname}`);
    }
}

const newTeach = new Teacher("TeachName", "teacher@college.com", "1234")

newTeach.addCourse();
newTeach.logMe();

const masalaChai = new User("masalaChai")

masalaChai.logMe();

console.log(newTeach instanceof User)