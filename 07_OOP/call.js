function SetUsername(uname){
    //complex db calls
    this.uname = uname
}

function createUser(uname, email, pword){
    SetUsername.call(this, uname)

    this.email = email
    this.pword = pword
}

const js = new createUser("jscript", "js@example.com", "1234")

console.log(js);
